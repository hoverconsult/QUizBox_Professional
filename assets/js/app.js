import { ApiClient, ApiError, sessionStorageAdapter } from "./api-client.js";

const config = window.QUIZBOX_CONFIG || {};
const api = new ApiClient(config);
const app = document.querySelector("#app");
const badge = document.querySelector("#connectionBadge");
const accountButton = document.querySelector("#accountButton");
let currentUser = null;
let progressTimer = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function setConnection(state, label) {
  badge.dataset.state = state;
  badge.textContent = label;
}

function routeParts() {
  return (location.hash.replace(/^#\/?/, "") || "home").split("/").map(decodeURIComponent);
}

function navigate(path) {
  location.hash = `#/${path}`;
}

function message(text, type = "error") {
  return `<div class="message ${type === "success" ? "success" : ""}" role="status">${escapeHtml(text)}</div>`;
}

function setLoading(label = "Loading…") {
  app.innerHTML = `<section class="page-shell loading-view" aria-busy="true"><p class="eyebrow">${escapeHtml(label)}</p><article class="track-card skeleton" aria-hidden="true"></article></section>`;
}

async function refreshIdentity() {
  if (!sessionStorageAdapter.getToken()) {
    currentUser = null;
    accountButton.textContent = "Sign in";
    return;
  }
  try {
    const response = await api.me();
    currentUser = response.data.user;
    accountButton.textContent = currentUser.profile?.display_name || "Dashboard";
  } catch {
    sessionStorageAdapter.clear();
    currentUser = null;
    accountButton.textContent = "Sign in";
  }
}

async function renderHome() {
  setLoading("Loading global registry");
  const [academyResponse, trackResponse, courseResponse] = await Promise.all([
    api.academies(), api.tracks(), api.courses()
  ]);
  const academies = academyResponse.data.academies || [];
  const tracks = trackResponse.data.tracks || [];
  const courses = courseResponse.data.courses || [];
  app.innerHTML = `
    <section class="hero" aria-labelledby="hero-title">
      <p class="eyebrow">Professional capability, one platform</p>
      <h1 id="hero-title">Build practical capability that travels with you.</h1>
      <p class="hero-copy">Explore independent professional academies and continue your learning across tracks.</p>
      <div class="button-row">
        <button class="primary-button" data-action="${currentUser ? "dashboard" : "register"}">${currentUser ? "Open dashboard" : "Create free account"}</button>
        <button class="text-button" data-action="catalogue">Explore academies</button>
      </div>
    </section>
    <section id="catalogue" class="catalogue" aria-labelledby="catalogue-title">
      <div class="section-heading"><div><p class="eyebrow">Global registry</p><h2 id="catalogue-title">Academies and tracks</h2></div><p class="track-count">${tracks.length} learning tracks</p></div>
      <div class="track-grid">
        ${academies.map((academy) => {
          const academyTracks = tracks.filter((track) => track.academy_id === academy.academy_id);
          return `<article class="track-card">
            <p class="eyebrow">Academy</p>
            <h3>${escapeHtml(academy.name)}</h3>
            <p>${academyTracks.length} track${academyTracks.length === 1 ? "" : "s"} · ${academyTracks.reduce((sum, track) => sum + Number(track.course_count || 0), 0)} courses</p>
            <ul class="item-list">${academyTracks.map((track) => {
              const trackCourses = courses.filter((course) => course.track_id === track.track_id);
              return `<li><strong>${escapeHtml(track.name)}</strong><br><span class="form-note">${trackCourses.length} registered courses</span>
                <div><button class="lesson-link" data-action="track" data-id="${escapeHtml(track.track_id)}">View courses →</button></div></li>`;
            }).join("")}</ul>
          </article>`;
        }).join("")}
      </div>
    </section>`;
  bindCommonActions();
}

function authTemplate(mode, feedback = "") {
  const register = mode === "register";
  app.innerHTML = `
    <section class="auth-layout">
      <div class="auth-intro"><p class="eyebrow">QuizBox learner account</p><h1>One account. Every professional track.</h1><p class="hero-copy">Your enrollments and progress remain connected across academies.</p></div>
      <div class="auth-panel">
        <p class="eyebrow">${register ? "New learner" : "Welcome back"}</p>
        <h1>${register ? "Create your account" : "Sign in"}</h1>
        ${feedback}
        <form id="authForm" novalidate>
          ${register ? `<div class="form-field"><label for="displayName">Name</label><input id="displayName" name="displayName" autocomplete="name" minlength="2" maxlength="100" required></div>` : ""}
          <div class="form-field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
          <div class="form-field"><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="${register ? "new-password" : "current-password"}" minlength="10" required></div>
          ${register ? `<p class="form-note">Use at least 10 characters.</p>` : ""}
          <div class="button-row"><button class="primary-button" type="submit">${register ? "Register" : "Login"}</button>
            <button class="secondary-button" type="button" data-action="${register ? "login" : "register"}">${register ? "I have an account" : "Create account"}</button></div>
        </form>
        ${register ? "" : `<button class="lesson-link" data-action="reset">Forgot password?</button>`}
      </div>
    </section>`;
  bindCommonActions();
  document.querySelector("#authForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const submit = event.currentTarget.querySelector("[type=submit]");
    submit.disabled = true;
    try {
      const payload = Object.fromEntries(form.entries());
      const response = register ? await api.register(payload) : await api.login(payload);
      sessionStorageAdapter.set({token: response.data.token, expiresAt: response.data.expiresAt});
      await refreshIdentity();
      navigate("dashboard");
    } catch (error) {
      authTemplate(mode, message(error.message));
    } finally {
      submit.disabled = false;
    }
  });
}

async function renderDashboard() {
  if (!currentUser) return navigate("login");
  setLoading("Building your dashboard");
  const response = await api.dashboard();
  const dashboard = response.data.dashboard;
  app.innerHTML = `<section class="page-shell">
    <header class="page-header"><div><p class="eyebrow">Learner dashboard</p><h1>Welcome, ${escapeHtml(dashboard.profile.profile?.display_name || "learner")}.</h1></div>
      <div class="button-row">${dashboard.profile.role === "ADMIN" ? `<button class="secondary-button" data-action="admin">Administration</button>` : ""}<button class="secondary-button danger-button" data-action="logout">Logout</button></div></header>
    <div class="dashboard-grid">
      ${dashboardSection("Continue learning", dashboard.continue_learning, true, "wide")}
      ${dashboardSection("My courses", dashboard.courses, true)}
      ${simpleList("My academies", dashboard.academies, "name")}
      ${simpleList("My tracks", dashboard.tracks, "name")}
      ${dashboardSection("Recommended courses", dashboard.recommended_courses, false, "wide")}
      <section class="dashboard-card"><h2>Profile summary</h2><p>${escapeHtml(dashboard.profile.email)}</p><p class="form-note">${escapeHtml(dashboard.profile.role)}</p></section>
      <section class="dashboard-card full"><h2>Recent activity</h2>${dashboard.recent_activity.length ? `<ul class="item-list">${dashboard.recent_activity.map((item) => `<li>${escapeHtml(item.action.replaceAll("_", " "))}<br><span class="form-note">${formatDate(item.occurred_at)}</span></li>`).join("")}</ul>` : `<p class="empty-state">Your activity will appear here.</p>`}</section>
    </div>
  </section>`;
  bindCommonActions();
}

function dashboardSection(title, items, showProgress, className = "") {
  return `<section class="dashboard-card ${className}"><h2>${escapeHtml(title)}</h2>${items.length ? `<ul class="item-list">${items.map((item) => `<li>
    <button class="lesson-link" data-action="course" data-id="${escapeHtml(item.course_id)}">${escapeHtml(item.title)}</button>
    ${showProgress ? `<div class="progress-bar" aria-label="${Number(item.completion_percent || 0)} percent complete"><span style="width:${Number(item.completion_percent || 0)}%"></span></div><span class="form-note">${Number(item.completion_percent || 0)}% complete</span>` : `<span class="pill">${escapeHtml(item.level || item.access_type || "")}</span>`}
  </li>`).join("")}</ul>` : `<p class="empty-state">Nothing here yet.</p>`}</section>`;
}

function simpleList(title, items, field) {
  return `<section class="dashboard-card"><h2>${escapeHtml(title)}</h2>${items.length ? `<ul class="item-list">${items.map((item) => `<li>${escapeHtml(item[field])}</li>`).join("")}</ul>` : `<p class="empty-state">Enroll in a course to populate this section.</p>`}</section>`;
}

async function renderTrack(trackId) {
  setLoading("Loading courses");
  const [tracksResponse, coursesResponse] = await Promise.all([api.tracks(), api.courses(trackId)]);
  const track = tracksResponse.data.tracks.find((item) => item.track_id === trackId);
  const courses = coursesResponse.data.courses;
  if (!track) throw new ApiError("Track was not found.", "RESOURCE_NOT_FOUND");
  app.innerHTML = `<section class="page-shell">
    <p class="breadcrumbs"><button class="lesson-link" data-action="home">All academies</button> / ${escapeHtml(track.academy_name)}</p>
    <header class="page-header"><div><p class="eyebrow">Learning track</p><h1>${escapeHtml(track.name)}</h1><p>${escapeHtml(track.description)}</p></div></header>
    <div class="track-grid">${courses.map((course) => `<article class="track-card">
      <p class="eyebrow">${escapeHtml(course.level)}</p><h3>${escapeHtml(course.title)}</h3>
      <p>${escapeHtml(course.lifecycle_status)} · ${escapeHtml(course.access_type)}</p>
      <div class="track-meta"><button class="secondary-button" data-action="course" data-id="${escapeHtml(course.course_id)}">Open course</button></div>
    </article>`).join("") || `<p class="empty-state">No courses registered.</p>`}</div>
  </section>`;
  bindCommonActions();
}

async function renderCourse(courseId) {
  setLoading("Loading course");
  const course = (await api.course(courseId)).data.course;
  let enrollment = null;
  let courseProgress = null;
  if (currentUser) {
    const dashboard = (await api.dashboard()).data.dashboard;
    enrollment = dashboard.courses.find((item) => item.course_id === courseId);
    courseProgress = enrollment;
  }
  app.innerHTML = `<section class="course-layout">
    <aside class="course-sidebar">
      <p class="eyebrow">${escapeHtml(course.level)}</p><h2>${escapeHtml(course.title)}</h2>
      <p>${course.modules.length} modules · ${escapeHtml(course.access_type)}</p>
      ${courseProgress ? `<div class="progress-bar"><span style="width:${courseProgress.completion_percent}%"></span></div><p class="form-note">${courseProgress.completion_percent}% complete</p>` : ""}
      <div class="button-row">
        ${enrollment ? `<button class="secondary-button danger-button" data-action="unenroll" data-id="${escapeHtml(courseId)}">Unenroll</button>` :
          `<button class="primary-button" data-action="enroll" data-id="${escapeHtml(courseId)}">${currentUser ? "Enroll" : "Sign in to enroll"}</button>`}
      </div>
    </aside>
    <div class="course-content">
      <p class="breadcrumbs"><button class="lesson-link" data-action="track" data-id="${escapeHtml(course.track_id)}">Track</button> / Course</p>
      <h1>${escapeHtml(course.title)}</h1>
      ${!course.content_available ? message("Course content is registered but not yet available for learning.") : `
        <h2>Modules and lessons</h2><ul class="module-list">${course.modules.map((module) => `<li><details open><summary><strong>${module.sequence}. ${escapeHtml(module.title)}</strong></summary>
          <ul class="lesson-links">${module.lessons.map((lesson) => `<li><button class="lesson-link" data-action="lesson" data-course="${escapeHtml(courseId)}" data-id="${escapeHtml(lesson.lesson_id)}" ${!enrollment ? "disabled" : ""}>${lesson.sequence}. ${escapeHtml(lesson.title)}</button></li>`).join("")}</ul>
        </details></li>`).join("")}</ul>`}
      ${courseProgress?.last_lesson_id ? `<button class="primary-button" data-action="lesson" data-course="${escapeHtml(courseId)}" data-id="${escapeHtml(courseProgress.last_lesson_id)}">Resume learning</button>` : ""}
      ${enrollment ? `<hr><h2>Assessment & certification</h2><div class="button-row"><button class="secondary-button" data-action="assessment-list" data-course="${escapeHtml(courseId)}">Assessments</button><button class="secondary-button" data-action="certificate" data-course="${escapeHtml(courseId)}">Request certificate</button></div>
      <h2>Prompt Lab</h2><form id="promptLabForm"><div class="form-field"><label for="promptResponse">Your prompt exercise</label><textarea id="promptResponse" name="responseText" rows="6" minlength="10" required></textarea></div><button class="secondary-button" type="submit">Save prompt attempt</button></form>` : ""}
    </div>
  </section>`;
  bindCommonActions();
  document.querySelector("#promptLabForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const responseText = new FormData(event.currentTarget).get("responseText");
    try {
      await api.submitPromptLab({courseId, moduleId: course.modules[0]?.module_id || "", promptLabId: `${courseId}-PROMPT-LAB`, responseText});
      event.currentTarget.insertAdjacentHTML("beforebegin", message("Prompt attempt saved.", "success"));
      event.currentTarget.reset();
    } catch (error) { event.currentTarget.insertAdjacentHTML("beforebegin", message(error.message)); }
  });
}

async function renderAssessments(courseId) {
  setLoading("Loading assessments");
  const assessments = (await api.assessments(courseId)).data.assessments;
  app.innerHTML = `<section class="page-shell"><p class="breadcrumbs"><button class="lesson-link" data-action="course" data-id="${escapeHtml(courseId)}">Course</button> / Assessments</p><h1>Course assessments</h1>
    ${assessments.length ? `<div class="track-grid">${assessments.map((assessment) => `<article class="track-card"><h3>${escapeHtml(assessment.title)}</h3><p>Pass ${assessment.passing_score}% · ${assessment.maximum_attempts} attempts</p><button class="primary-button" data-action="assessment-start" data-id="${escapeHtml(assessment.assessment_id)}" data-course="${escapeHtml(courseId)}">Start assessment</button></article>`).join("")}</div>` : `<p class="empty-state">No published assessments yet.</p>`}</section>`;
  bindCommonActions();
}

async function startAssessment(assessmentId, courseId) {
  setLoading("Preparing randomized questions");
  const response = await api.startAssessment(assessmentId);
  const assessment = response.data.assessment;
  app.innerHTML = `<section class="page-shell"><p class="eyebrow">Assessment</p><h1>${escapeHtml(assessment.title)}</h1><form id="assessmentForm">
    ${assessment.questions.map((question, index) => `<fieldset class="dashboard-card full"><legend><strong>${index + 1}. ${escapeHtml(question.question)}</strong></legend>
      ${(question.options || []).length ? question.options.map((option) => `<label class="form-field"><span><input type="${question.type === "MULTIPLE_SELECT" ? "checkbox" : "radio"}" name="${escapeHtml(question.question_id)}" value="${escapeHtml(option)}"> ${escapeHtml(option)}</span></label>`).join("") : `<textarea name="${escapeHtml(question.question_id)}" rows="5"></textarea>`}
    </fieldset>`).join("")}<button class="primary-button" type="submit">Submit assessment</button></form></section>`;
  document.querySelector("#assessmentForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const responses = {};
    assessment.questions.forEach((question) => {
      const values = data.getAll(question.question_id);
      responses[question.question_id] = question.type === "MULTIPLE_SELECT" ? values : (values[0] || "");
    });
    try {
      const result = (await api.submitAssessment(response.data.attempt_id, responses)).data;
      app.innerHTML = `<section class="page-shell"><p class="eyebrow">${result.passed ? "Passed" : "Not yet passed"}</p><h1>${result.score}%</h1><p>${result.passed ? "Assessment requirement achieved." : "Review the course and try again if attempts remain."}</p><button class="primary-button" data-action="course" data-id="${escapeHtml(courseId)}">Return to course</button></section>`;
      bindCommonActions();
    } catch (error) { event.currentTarget.insertAdjacentHTML("beforebegin", message(error.message)); }
  });
}

async function renderAdmin() {
  if (currentUser?.role !== "ADMIN") return navigate("dashboard");
  setLoading("Loading administration");
  const summary = (await api.adminSummary()).data.admin;
  app.innerHTML = `<section class="page-shell"><p class="eyebrow">Basic administration</p><h1>Platform administration</h1>
    <div class="dashboard-grid">${["academies","tracks","courses","learners","enrollments","assessments","certificates"].map((key) => `<section class="dashboard-card"><h2>${escapeHtml(key)}</h2><p>${(summary[key] || []).length} records</p></section>`).join("")}</div>
    <h2>Create assessment</h2><form id="adminAssessmentForm"><div class="form-field"><label>Course ID<input name="courseId" required></label></div><div class="form-field"><label>Title<input name="title" required></label></div><div class="form-field"><label>Question<input name="question" required></label></div><div class="form-field"><label>Correct answer<input name="correctAnswer" required></label></div><button class="primary-button" type="submit">Create draft</button></form></section>`;
  document.querySelector("#adminAssessmentForm").addEventListener("submit", async (event) => {
    event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const created = (await api.adminCreateAssessment({courseId: values.courseId, title: values.title, questions: [{type: "TRUE_FALSE", question: values.question, options: ["True","False"], correctAnswer: values.correctAnswer, competencyId: "GENERAL"}]})).data;
      await api.adminPublish({resourceType: "ASSESSMENT", resourceId: created.assessment_id, publish: true});
      event.currentTarget.insertAdjacentHTML("beforebegin", message("Assessment created and published.", "success"));
    } catch (error) { event.currentTarget.insertAdjacentHTML("beforebegin", message(error.message)); }
  });
}

async function renderLesson(courseId, lessonId) {
  if (!currentUser) return navigate("login");
  setLoading("Loading lesson");
  const [lessonResponse, courseResponse, progressResponse] = await Promise.all([
    api.lesson(courseId, lessonId), api.course(courseId), api.progress()
  ]);
  const lesson = lessonResponse.data.lesson;
  const course = courseResponse.data.course;
  const flatLessons = course.modules.flatMap((module) => module.lessons.map((item) => ({...item, module_id: module.module_id})));
  const index = flatLessons.findIndex((item) => item.lesson_id === lessonId);
  const previous = flatLessons[index - 1];
  const next = flatLessons[index + 1];
  const courseProgress = progressResponse.data.progress.courses.find((item) => item.course_id === courseId);
  app.innerHTML = `<section class="course-layout">
    <aside class="course-sidebar"><p class="eyebrow">Course</p><h2>${escapeHtml(course.title)}</h2>
      <ul class="module-list">${course.modules.map((module) => `<li><details ${module.module_id === lesson.module_id ? "open" : ""}><summary>${escapeHtml(module.title)}</summary>
        <ul class="lesson-links">${module.lessons.map((item) => `<li><button class="lesson-link" data-action="lesson" data-course="${escapeHtml(courseId)}" data-id="${escapeHtml(item.lesson_id)}">${escapeHtml(item.title)}</button></li>`).join("")}</ul>
      </details></li>`).join("")}</ul></aside>
    <article class="course-content lesson-reader">
      <p class="breadcrumbs"><button class="lesson-link" data-action="course" data-id="${escapeHtml(courseId)}">Course overview</button> / ${escapeHtml(lesson.module_title)}</p>
      ${renderMarkdown(lesson.content)}
      <div class="lesson-nav">
        ${previous ? `<button class="secondary-button" data-action="lesson" data-course="${escapeHtml(courseId)}" data-id="${escapeHtml(previous.lesson_id)}">← Previous</button>` : "<span></span>"}
        <button class="primary-button" data-action="complete" data-course="${escapeHtml(courseId)}" data-module="${escapeHtml(lesson.module_id)}" data-id="${escapeHtml(lessonId)}">${next ? "Complete & next" : "Complete lesson"}</button>
        ${next ? `<button class="secondary-button" data-action="lesson" data-course="${escapeHtml(courseId)}" data-id="${escapeHtml(next.lesson_id)}">Next →</button>` : ""}
      </div>
    </article>
  </section>`;
  bindCommonActions();
  await api.updateProgress({courseId, moduleId: lesson.module_id, lessonId, lastPosition: courseProgress?.last_lesson_id === lessonId ? courseProgress.last_position : 0, completed: false});
  if (courseProgress?.last_lesson_id === lessonId && courseProgress.last_position > 0) {
    requestAnimationFrame(() => window.scrollTo({top: document.documentElement.scrollHeight * courseProgress.last_position / 100}));
  }
  attachProgressTracking(courseId, lesson.module_id, lessonId);
}

function renderMarkdown(markdown) {
  const lines = String(markdown || "").replace(/\r/g, "").split("\n");
  let html = "";
  let inCode = false;
  let inList = false;
  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const raw = lines[lineIndex];
    if (raw.startsWith("```")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += inCode ? "</code></pre>" : "<pre><code>";
      inCode = !inCode; continue;
    }
    if (inCode) { html += `${escapeHtml(raw)}\n`; continue; }
    if (/^\|.*\|$/.test(raw) && /^\|[\s:|-]+\|$/.test(lines[lineIndex + 1] || "")) {
      if (inList) { html += "</ul>"; inList = false; }
      const headers = tableCells(raw);
      const rows = [];
      lineIndex += 2;
      while (lineIndex < lines.length && /^\|.*\|$/.test(lines[lineIndex])) {
        rows.push(tableCells(lines[lineIndex]));
        lineIndex += 1;
      }
      lineIndex -= 1;
      html += `<table><thead><tr>${headers.map((cell) => `<th>${inlineMarkdown(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      continue;
    }
    if (/^[-*] /.test(raw)) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += `<li>${inlineMarkdown(raw.slice(2))}</li>`; continue;
    }
    if (inList) { html += "</ul>"; inList = false; }
    if (/^### /.test(raw)) html += `<h3>${inlineMarkdown(raw.slice(4))}</h3>`;
    else if (/^## /.test(raw)) html += `<h2>${inlineMarkdown(raw.slice(3))}</h2>`;
    else if (/^# /.test(raw)) html += `<h1>${inlineMarkdown(raw.slice(2))}</h1>`;
    else if (/^> /.test(raw)) html += `<blockquote>${inlineMarkdown(raw.slice(2))}</blockquote>`;
    else if (raw.trim()) html += `<p>${inlineMarkdown(raw)}</p>`;
  }
  if (inList) html += "</ul>";
  if (inCode) html += "</code></pre>";
  return html;
}

function tableCells(line) {
  return line.slice(1, -1).split("|").map((cell) => cell.trim());
}

function inlineMarkdown(value) {
  let text = escapeHtml(value);
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/!\[([^\]]*)\]\((https:\/\/[^)\s]+)\)/g, '<img alt="$1" src="$2" loading="lazy">');
  text = text.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener noreferrer" target="_blank">$1</a>');
  return text;
}

function attachProgressTracking(courseId, moduleId, lessonId) {
  clearTimeout(progressTimer);
  const save = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const lastPosition = Math.round(Math.min(100, scrollY / max * 100));
    api.updateProgress({courseId, moduleId, lessonId, lastPosition, completed: false}).catch(() => {});
  };
  window.onscroll = () => {
    clearTimeout(progressTimer);
    progressTimer = setTimeout(save, 1200);
  };
}

function bindCommonActions() {
  app.querySelectorAll("[data-action]").forEach((element) => element.addEventListener("click", handleAction));
}

async function handleAction(event) {
  const target = event.currentTarget;
  const action = target.dataset.action;
  try {
    if (action === "home") navigate("home");
    if (action === "catalogue") document.querySelector("#catalogue")?.scrollIntoView({behavior: "smooth"});
    if (action === "login") navigate("login");
    if (action === "register") navigate("register");
    if (action === "dashboard") navigate("dashboard");
    if (action === "admin") navigate("admin");
    if (action === "track") navigate(`track/${encodeURIComponent(target.dataset.id)}`);
    if (action === "course") navigate(`course/${encodeURIComponent(target.dataset.id)}`);
    if (action === "lesson") navigate(`lesson/${encodeURIComponent(target.dataset.course)}/${encodeURIComponent(target.dataset.id)}`);
    if (action === "reset") {
      const email = document.querySelector("#email")?.value || "";
      if (!email) throw new ApiError("Enter your email first.", "VALIDATION_ERROR");
      await api.reset(email);
      authTemplate("login", message("Reset request accepted. Email delivery is planned for a later milestone.", "success"));
    }
    if (action === "logout") {
      await api.logout(); sessionStorageAdapter.clear(); currentUser = null; navigate("home");
    }
    if (action === "enroll") {
      if (!currentUser) return navigate("login");
      await api.enroll(target.dataset.id); await renderCourse(target.dataset.id);
    }
    if (action === "unenroll") {
      await api.enroll(target.dataset.id, "UNENROLL"); await renderCourse(target.dataset.id);
    }
    if (action === "complete") {
      await api.updateProgress({courseId: target.dataset.course, moduleId: target.dataset.module, lessonId: target.dataset.id, lastPosition: 100, completed: true});
      const course = (await api.course(target.dataset.course)).data.course;
      const lessons = course.modules.flatMap((module) => module.lessons);
      const index = lessons.findIndex((lesson) => lesson.lesson_id === target.dataset.id);
      const next = lessons[index + 1];
      navigate(next ? `lesson/${encodeURIComponent(target.dataset.course)}/${encodeURIComponent(next.lesson_id)}` : "dashboard");
    }
    if (action === "assessment-list") navigate(`assessments/${encodeURIComponent(target.dataset.course)}`);
    if (action === "assessment-start") await startAssessment(target.dataset.id, target.dataset.course);
    if (action === "certificate") {
      const certificate = (await api.issueCertificate(target.dataset.course)).data.certificate;
      target.closest(".course-content").insertAdjacentHTML("afterbegin", message(`Certificate issued. Verification code: ${certificate.verification_code}`, "success"));
    }
  } catch (error) {
    const container = document.createElement("div");
    container.innerHTML = message(error.message);
    app.prepend(container.firstElementChild);
  }
}

function formatDate(value) {
  try { return new Intl.DateTimeFormat(undefined, {dateStyle: "medium", timeStyle: "short"}).format(new Date(value)); }
  catch { return String(value || ""); }
}

async function router() {
  window.onscroll = null;
  clearTimeout(progressTimer);
  setConnection("checking", "Connecting…");
  try {
    await api.health();
    setConnection("online", "Platform online");
    await refreshIdentity();
    const [route, first, second] = routeParts();
    if (route === "login") return authTemplate("login");
    if (route === "register") return authTemplate("register");
    if (route === "dashboard") return renderDashboard();
    if (route === "track" && first) return renderTrack(first);
    if (route === "course" && first) return renderCourse(first);
    if (route === "lesson" && first && second) return renderLesson(first, second);
    if (route === "assessments" && first) return renderAssessments(first);
    if (route === "admin") return renderAdmin();
    return renderHome();
  } catch (error) {
    setConnection("offline", "Connection needed");
    app.innerHTML = `<section class="page-shell"><h1>We could not load QuizBox.</h1>${message(error.code === "API_NOT_CONFIGURED" ? "Set apiBaseUrl in runtime-config.js, or run npm run dev." : `${error.message} (${error.code})`)}<button class="primary-button" onclick="location.reload()">Try again</button></section>`;
  }
}

accountButton.addEventListener("click", () => navigate(currentUser ? "dashboard" : "login"));
window.addEventListener("hashchange", router);
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js").catch(() => {});
router();
