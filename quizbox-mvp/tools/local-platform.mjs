import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash } from "node:crypto";

const now = () => new Date().toISOString();
const id = (prefix) => `${prefix}_${randomUUID()}`;

export class LocalPlatform {
  constructor(workspaceRoot) {
    this.workspaceRoot = workspaceRoot;
    this.registryPath = path.join(workspaceRoot, "platform-contracts/v1/registries/GLOBAL_CONTENT_REGISTRY.json");
    this.users = new Map();
    this.sessions = new Map();
    this.enrollments = [];
    this.progress = [];
    this.audit = [];
    this.assessments = new Map();
    this.attempts = new Map();
    this.competencies = [];
    this.certificates = [];
    this.entitlements = [];
    this.promptSubmissions = [];
    this.courseDirectories = new Map();
  }

  async registry() { return JSON.parse(await readFile(this.registryPath, "utf8")); }

  async academies() {
    const registry = await this.registry();
    return registry.academies.map((academy) => ({
      academy_id: academy.academy_id, slug: academy.slug, name: academy.name,
      status: academy.status, track_count: academy.track_ids.length
    }));
  }

  async tracks(academyId = "") {
    const registry = await this.registry();
    const names = Object.fromEntries(registry.academies.map((academy) => [academy.academy_id, academy.name]));
    return registry.tracks.filter((track) => !academyId || track.academy_id === academyId).map((track) => ({
      ...track, academy_name: names[track.academy_id]
    }));
  }

  async courses(trackId = "") {
    const registry = await this.registry();
    const tracks = registry.tracks.filter((track) => !trackId || track.track_id === trackId);
    const result = [];
    for (const track of tracks) {
      const cataloguePath = path.join(this.workspaceRoot, track.catalogue_source);
      const catalogue = JSON.parse(await readFile(cataloguePath, "utf8"));
      for (const course of catalogue.courses || []) {
        result.push({
          course_id: course.course_id,
          track_id: track.track_id,
          academy_id: track.academy_id,
          slug: course.slug || course.course_slug || course.course_id.toLowerCase(),
          title: course.title,
          level: String(course.level || "").toUpperCase(),
          lifecycle_status: String(course.lifecycle_status || course.status || "DRAFT").toUpperCase(),
          access_type: String(course.access_type || "FREE").toUpperCase(),
          product_id: course.product_id || null
        });
      }
    }
    return result;
  }

  async courseDirectory(course) {
    if (this.courseDirectories.has(course.course_id)) return this.courseDirectories.get(course.course_id);
    const registry = await this.registry();
    const track = registry.tracks.find((item) => item.track_id === course.track_id);
    if (!track) throw this.error("CONTENT_INTEGRITY_ERROR", "Course references an unknown track.", 500);
    const root = path.resolve(this.workspaceRoot, track.source_package_path);
    const matches = [];
    await this.walkManifests(root, async (manifestPath) => {
      try {
        const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
        if (manifest.course_id === course.course_id && manifest.track_id === course.track_id) matches.push(path.dirname(manifestPath));
      } catch {}
    });
    if (matches.length !== 1) throw this.error("CONTENT_INTEGRITY_ERROR", matches.length ? "Duplicate course manifests found." : "Course manifest is missing.", 500);
    this.courseDirectories.set(course.course_id, matches[0]);
    return matches[0];
  }

  async walkManifests(directory, visit) {
    const ignored = new Set([".git", ".qa", "node_modules", "platform-contracts", "quizbox-mvp", "source", "docs", "tests", "codex"]);
    for (const entry of await readdir(directory, {withFileTypes: true})) {
      if (ignored.has(entry.name)) continue;
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) await this.walkManifests(absolute, visit);
      else if (entry.isFile() && entry.name === "course_manifest.json") await visit(absolute);
    }
  }

  async course(courseId) {
    const summary = (await this.courses()).find((course) => course.course_id === courseId);
    if (!summary) throw this.error("RESOURCE_NOT_FOUND", "Course was not found.", 404);
    const directory = await this.courseDirectory(summary);
    const manifest = JSON.parse(await readFile(path.join(directory, "course_manifest.json"), "utf8"));
    let modulesDocument = { modules: manifest.modules || [] };
    try { modulesDocument = JSON.parse(await readFile(path.join(directory, "modules.json"), "utf8")); } catch {}
    return {
      ...summary,
      content_available: (modulesDocument.modules || []).length > 0,
      content_version: manifest.version || manifest.content_version || "legacy",
      completion_requirements: manifest.completion_requirements || {},
      modules: this.normalizeModules(summary.course_id, modulesDocument.modules || manifest.modules || [])
    };
  }

  normalizeModules(courseId, modules) {
    return modules.map((module, moduleIndex) => {
      const number = moduleIndex + 1;
      const moduleId = module.module_id || `${courseId}-M${String(number).padStart(2, "0")}`;
      const sourceLessons = module.lessons || [{
        lesson_id: `${moduleId}-L01`,
        lesson_title: module.title || module.module_title,
        file: `modules/module-${String(number).padStart(2, "0")}/lesson-01.md`
      }];
      return {
        module_id: moduleId,
        sequence: number,
        title: module.title || module.module_title,
        description: module.module_description || "",
        lessons: sourceLessons.map((lesson, lessonIndex) => ({
          lesson_id: lesson.lesson_id || `${moduleId}-L${String(lessonIndex + 1).padStart(2, "0")}`,
          sequence: lessonIndex + 1,
          title: lesson.title || lesson.lesson_title,
          file: lesson.file
        }))
      };
    });
  }

  async lesson(courseId, lessonId) {
    const course = await this.course(courseId);
    let found;
    for (const module of course.modules) {
      const lesson = module.lessons.find((item) => item.lesson_id === lessonId);
      if (lesson) found = {...lesson, module_id: module.module_id, module_title: module.title};
    }
    if (!found) throw this.error("RESOURCE_NOT_FOUND", "Lesson was not found.", 404);
    const safePath = path.normalize(found.file);
    if (safePath.startsWith("..") || path.isAbsolute(safePath)) throw this.error("CONTENT_INTEGRITY_ERROR", "Unsafe lesson path.", 500);
    const content = await readFile(path.join(await this.courseDirectory(course), safePath), "utf8");
    return {...found, course_id: courseId, course_title: course.title, track_id: course.track_id, academy_id: course.academy_id, content_format: "markdown", content};
  }

  requireEnrollment(userId, courseId) {
    const enrollment = this.enrollments.find((item) => item.user_id === userId && item.course_id === courseId && item.status === "ACTIVE");
    if (!enrollment) throw this.error("FORBIDDEN", "Active enrollment is required.", 403);
    return enrollment;
  }

  passwordHash(password, salt) { return scryptSync(password, salt, 64); }

  register({email, password, displayName}) {
    email = String(email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw this.error("VALIDATION_ERROR", "Enter a valid email address.", 400);
    if (String(password || "").length < 10) throw this.error("VALIDATION_ERROR", "Password must contain at least 10 characters.", 400);
    if (String(displayName || "").trim().length < 2) throw this.error("VALIDATION_ERROR", "Display name is required.", 400);
    if ([...this.users.values()].some((user) => user.email === email)) throw this.error("CONFLICT", "An account already exists for this email.", 409);
    const salt = randomBytes(24).toString("hex");
    const user = {user_id: id("usr"), email, password_hash: this.passwordHash(password, salt), salt, display_name: displayName.trim(), status: "ACTIVE", role: email === "admin@example.test" ? "ADMIN" : "LEARNER", created_at: now()};
    this.users.set(user.user_id, user);
    this.log(user.user_id, "USER_REGISTERED", "USER", user.user_id);
    return this.createSession(user);
  }

  login({email, password}) {
    email = String(email || "").trim().toLowerCase();
    const user = [...this.users.values()].find((item) => item.email === email);
    const candidate = user ? this.passwordHash(String(password || ""), user.salt) : randomBytes(64);
    if (!user || !timingSafeEqual(candidate, user.password_hash)) throw this.error("AUTH_INVALID_CREDENTIALS", "Email or password is incorrect.", 401);
    this.log(user.user_id, "LOGIN_SUCCEEDED", "USER", user.user_id);
    return this.createSession(user);
  }

  createSession(user) {
    const token = randomBytes(48).toString("base64url");
    const session = {session_id: id("ses"), user_id: user.user_id, token_hash: this.tokenHash(token), expires_at: new Date(Date.now() + 86400000).toISOString(), revoked_at: null};
    this.sessions.set(session.session_id, session);
    return {token, expiresAt: session.expires_at, session: {session_id: session.session_id, user_id: user.user_id}};
  }

  tokenHash(token) { return createHash("sha256").update(String(token)).digest("hex"); }

  requireSession(token) {
    const hash = this.tokenHash(token);
    const session = [...this.sessions.values()].find((item) => item.token_hash === hash && !item.revoked_at);
    if (!session || new Date(session.expires_at) <= new Date()) throw this.error("SESSION_EXPIRED", "Your session has expired.", 401);
    const user = this.users.get(session.user_id);
    if (!user) throw this.error("AUTH_REQUIRED", "Sign in to continue.", 401);
    return {user, session};
  }

  logout(token) {
    const context = this.requireSession(token);
    context.session.revoked_at = now();
    this.log(context.user.user_id, "LOGOUT", "SESSION", context.session.session_id);
    return {loggedOut: true};
  }

  me(token) {
    const {user, session} = this.requireSession(token);
    return {user_id: user.user_id, email: user.email, account_status: user.status, role: user.role, profile: {display_name: user.display_name, bio: "", locale: "en"}, session: {expires_at: session.expires_at, renewed_token: null}};
  }

  async enroll(token, {courseId, action}) {
    const {user} = this.requireSession(token);
    const course = await this.course(courseId);
    if (action === "UNENROLL") {
      const enrollment = this.enrollments.find((item) => item.user_id === user.user_id && item.course_id === courseId && item.status === "ACTIVE");
      if (!enrollment) throw this.error("RESOURCE_NOT_FOUND", "Active enrollment was not found.", 404);
      enrollment.status = "UNENROLLED"; enrollment.unenrolled_at = now();
      return {enrollment};
    }
    if (course.access_type !== "FREE" && !this.hasEntitlement(user.user_id, course.course_id)) throw this.error("ENTITLEMENT_REQUIRED", "Premium course entitlement is required.", 403);
    let enrollment = this.enrollments.find((item) => item.user_id === user.user_id && item.course_id === courseId && item.status === "ACTIVE");
    if (enrollment) return {enrollment, created: false};
    enrollment = {enrollment_id: id("enr"), user_id: user.user_id, academy_id: course.academy_id, track_id: course.track_id, course_id: courseId, status: "ACTIVE", enrolled_at: now(), unenrolled_at: null};
    this.enrollments.push(enrollment);
    this.log(user.user_id, "COURSE_ENROLLED", "COURSE", courseId);
    return {enrollment, created: true};
  }

  async updateProgress(token, payload) {
    const {user} = this.requireSession(token);
    const enrollment = this.enrollments.find((item) => item.user_id === user.user_id && item.course_id === payload.courseId && item.status === "ACTIVE");
    if (!enrollment) throw this.error("FORBIDDEN", "Active enrollment is required.", 403);
    await this.lesson(payload.courseId, payload.lessonId);
    let record = this.progress.find((item) => item.user_id === user.user_id && item.course_id === payload.courseId && item.lesson_id === payload.lessonId);
    if (!record) {
      record = {progress_id: id("prg"), user_id: user.user_id, enrollment_id: enrollment.enrollment_id, academy_id: enrollment.academy_id, track_id: enrollment.track_id, course_id: payload.courseId, module_id: payload.moduleId, lesson_id: payload.lessonId, lesson_started_at: now(), created_at: now()};
      this.progress.push(record);
    }
    record.status = payload.completed ? "COMPLETED" : record.status === "COMPLETED" ? "COMPLETED" : "STARTED";
    record.lesson_completed_at = payload.completed ? (record.lesson_completed_at || now()) : record.lesson_completed_at || null;
    record.last_position = Math.max(0, Math.min(Number(payload.lastPosition || 0), 100));
    record.last_updated_at = now();
    this.log(user.user_id, "PROGRESS_UPDATED", "LESSON", payload.lessonId);
    return this.progressSummary(user.user_id);
  }

  async progressSummary(userId) {
    const active = this.enrollments.filter((item) => item.user_id === userId && item.status === "ACTIVE");
    const courses = [];
    for (const enrollment of active) {
      const course = await this.course(enrollment.course_id);
      const lessonIds = course.modules.flatMap((module) => module.lessons.map((lesson) => lesson.lesson_id));
      const rows = this.progress.filter((row) => row.user_id === userId && row.course_id === course.course_id);
      const completed = rows.filter((row) => row.status === "COMPLETED").length;
      const last = rows.sort((a, b) => String(b.last_updated_at).localeCompare(String(a.last_updated_at)))[0];
      courses.push({course_id: course.course_id, track_id: course.track_id, academy_id: course.academy_id, title: course.title, completed_lessons: completed, total_lessons: lessonIds.length, completion_percent: lessonIds.length ? Math.round(completed / lessonIds.length * 100) : 0, last_lesson_id: last?.lesson_id || null, last_module_id: last?.module_id || null, last_position: last?.last_position || 0, last_updated_at: last?.last_updated_at || enrollment.enrolled_at});
    }
    return {courses, tracks: this.aggregate(courses, "track_id"), academies: this.aggregate(courses, "academy_id")};
  }

  aggregate(courses, key) {
    const groups = new Map();
    for (const course of courses) {
      const group = groups.get(course[key]) || {id: course[key], completed: 0, total: 0};
      group.completed += course.completed_lessons; group.total += course.total_lessons; groups.set(course[key], group);
    }
    return [...groups.values()].map((group) => ({id: group.id, completion_percent: group.total ? Math.round(group.completed / group.total * 100) : 0}));
  }

  async dashboard(token) {
    const {user} = this.requireSession(token);
    const progress = await this.progressSummary(user.user_id);
    const enrolled = new Set(this.enrollments.filter((item) => item.user_id === user.user_id && item.status === "ACTIVE").map((item) => item.course_id));
    const courses = await this.courses();
    const academyIds = new Set(progress.courses.map((item) => item.academy_id));
    const trackIds = new Set(progress.courses.map((item) => item.track_id));
    return {profile: this.me(token), continue_learning: [...progress.courses].sort((a,b) => b.last_updated_at.localeCompare(a.last_updated_at)).slice(0,3), academies: (await this.academies()).filter((item) => academyIds.has(item.academy_id)), tracks: (await this.tracks()).filter((item) => trackIds.has(item.track_id)), courses: progress.courses, progress, recommended_courses: courses.filter((course) => course.access_type === "FREE" && !enrolled.has(course.course_id)).slice(0,6), recent_activity: this.audit.filter((row) => row.user_id === user.user_id).slice(-10).reverse()};
  }

  log(userId, action, resourceType, resourceId) { this.audit.push({user_id: userId, action, resource_type: resourceType, resource_id: resourceId, occurred_at: now()}); }
  error(code, message, status) { const error = new Error(message); error.code = code; error.status = status; return error; }

  requireAdmin(token) {
    const context = this.requireSession(token);
    if (context.user.role !== "ADMIN") throw this.error("FORBIDDEN", "Administrator access is required.", 403);
    return context;
  }

  hasEntitlement(userId, courseId) {
    return this.entitlements.some((item) => item.user_id === userId && item.course_id === courseId && item.status === "ACTIVE" && (!item.expires_at || new Date(item.expires_at) > new Date()));
  }

  grantEntitlement(token, payload) {
    const {user: admin} = this.requireAdmin(token);
    const record = {entitlement_id: id("ent"), user_id: payload.userId, course_id: payload.courseId, product_id: payload.productId || "", source: payload.source || "ADMIN", status: "ACTIVE", starts_at: now(), expires_at: payload.expiresAt || null, granted_by: admin.user_id};
    this.entitlements.push(record);
    return record;
  }

  createAssessment(token, payload) {
    this.requireAdmin(token);
    if (!payload.questions?.length) throw this.error("VALIDATION_ERROR", "At least one question is required.", 400);
    const assessment = {assessment_id: payload.assessmentId || id("asm"), course_id: payload.courseId, module_id: payload.moduleId || null, title: payload.title || "Course assessment", question_count: payload.questionCount || payload.questions.length, passing_score: payload.passingScore || 70, maximum_attempts: payload.maximumAttempts || 3, feedback_mode: payload.feedbackMode || "IMMEDIATE", status: "DRAFT", questions: payload.questions.map((question) => ({...question, question_id: question.questionId || id("que"), status: "DRAFT"}))};
    this.assessments.set(assessment.assessment_id, assessment);
    return {assessment_id: assessment.assessment_id, status: assessment.status};
  }

  publish(token, payload) {
    this.requireAdmin(token);
    if (payload.resourceType === "ASSESSMENT") {
      const assessment = this.assessments.get(payload.resourceId);
      if (!assessment) throw this.error("RESOURCE_NOT_FOUND", "Publish resource was not found.", 404);
      assessment.status = payload.publish === false ? "DRAFT" : "PUBLISHED";
      assessment.questions.forEach((question) => { question.status = assessment.status; });
      return {resource_type: "ASSESSMENT", resource_id: assessment.assessment_id, status: assessment.status};
    }
    return {resource_type: payload.resourceType, resource_id: payload.resourceId, status: payload.publish === false ? "DRAFT" : "PUBLISHED"};
  }

  listAssessments(token, courseId) {
    const {user} = this.requireSession(token); this.requireEnrollment(user.user_id, courseId);
    return [...this.assessments.values()].filter((item) => item.course_id === courseId && item.status === "PUBLISHED").map(({questions, ...item}) => ({...item, questions: undefined}));
  }

  startAssessment(token, assessmentId) {
    const {user} = this.requireSession(token);
    const assessment = this.assessments.get(assessmentId);
    if (!assessment || assessment.status !== "PUBLISHED") throw this.error("RESOURCE_NOT_FOUND", "Assessment was not found.", 404);
    this.requireEnrollment(user.user_id, assessment.course_id);
    const previous = [...this.attempts.values()].filter((item) => item.user_id === user.user_id && item.assessment_id === assessmentId);
    if (previous.length >= assessment.maximum_attempts) throw this.error("ATTEMPT_LIMIT_REACHED", "Maximum attempts reached.", 409);
    const questions = [...assessment.questions].sort(() => Math.random() - .5).slice(0, assessment.question_count);
    const attempt = {attempt_id: id("att"), assessment_id: assessmentId, course_id: assessment.course_id, user_id: user.user_id, questions, status: "STARTED", started_at: now()};
    this.attempts.set(attempt.attempt_id, attempt);
    return {attempt_id: attempt.attempt_id, assessment: {...assessment, questions: questions.map(({correctAnswer, competencyId, ...question}) => question)}};
  }

  submitAssessment(token, payload) {
    const {user} = this.requireSession(token);
    const attempt = this.attempts.get(payload.attemptId);
    if (!attempt || attempt.user_id !== user.user_id) throw this.error("RESOURCE_NOT_FOUND", "Assessment attempt was not found.", 404);
    if (attempt.status !== "STARTED") throw this.error("ATTEMPT_FINALIZED", "Assessment attempt is already finalized.", 409);
    const gradable = attempt.questions.filter((question) => question.type !== "SCENARIO");
    const normalize = (answer) => Array.isArray(answer) ? [...answer].map(String).sort() : String(answer);
    let correct = 0;
    for (const question of gradable) {
      const passed = JSON.stringify(normalize(payload.responses?.[question.question_id])) === JSON.stringify(normalize(question.correctAnswer));
      if (passed) correct += 1;
      if (question.competencyId) this.competencies.push({user_id: user.user_id, competency_id: question.competencyId, course_id: attempt.course_id, score: passed ? 100 : 0});
    }
    const assessment = this.assessments.get(attempt.assessment_id);
    attempt.score = gradable.length ? Math.round(correct / gradable.length * 100) : 0;
    attempt.status = attempt.score >= assessment.passing_score ? "PASSED" : "FAILED";
    attempt.submitted_at = now();
    return {attempt_id: attempt.attempt_id, score: attempt.score, passed: attempt.status === "PASSED", feedback: assessment.feedback_mode === "IMMEDIATE" ? {correct, gradable: gradable.length} : {deferred: true}};
  }

  async issueCertificate(token, courseId) {
    const {user} = this.requireSession(token); this.requireEnrollment(user.user_id, courseId);
    const progress = (await this.progressSummary(user.user_id)).courses.find((item) => item.course_id === courseId);
    if (!progress || progress.completion_percent < 100) throw this.error("CERTIFICATE_NOT_ELIGIBLE", "Complete every lesson before requesting a certificate.", 409);
    const required = [...this.assessments.values()].filter((item) => item.course_id === courseId && item.status === "PUBLISHED");
    if (required.length && ![...this.attempts.values()].some((item) => item.user_id === user.user_id && item.course_id === courseId && item.status === "PASSED")) throw this.error("CERTIFICATE_NOT_ELIGIBLE", "Pass the required assessment first.", 409);
    let certificate = this.certificates.find((item) => item.user_id === user.user_id && item.course_id === courseId);
    if (!certificate) {
      const course = await this.course(courseId);
      certificate = {certificate_id: id("cert"), verification_code: randomBytes(10).toString("hex").toUpperCase(), user_id: user.user_id, learner_name: user.display_name, academy_id: course.academy_id, track_id: course.track_id, course_id: courseId, completion_percent: 100, issue_date: now(), qr_payload: "", pdf_download: {implemented: false, status: "SKELETON"}};
      certificate.qr_payload = `quizbox:certificate:${certificate.verification_code}`; this.certificates.push(certificate);
    }
    return certificate;
  }

  verifyCertificate(code) {
    const certificate = this.certificates.find((item) => item.verification_code === code);
    return {valid: Boolean(certificate), certificate: certificate || null};
  }

  submitPrompt(token, payload) {
    const {user} = this.requireSession(token); this.requireEnrollment(user.user_id, payload.courseId);
    if (String(payload.responseText || "").trim().length < 10) throw this.error("VALIDATION_ERROR", "Prompt response is too short.", 400);
    const record = {submission_id: id("pls"), prompt_lab_id: payload.promptLabId, user_id: user.user_id, course_id: payload.courseId, module_id: payload.moduleId, response_text: payload.responseText.trim(), status: "SUBMITTED", submitted_at: now()};
    this.promptSubmissions.push(record); return record;
  }

  adminSummary(token) {
    this.requireAdmin(token);
    return {learners: [...this.users.values()].map((user) => ({user_id: user.user_id, email: user.email, status: user.status})), enrollments: this.enrollments, assessments: [...this.assessments.values()].map(({questions, ...item}) => item), certificates: this.certificates};
  }
}
