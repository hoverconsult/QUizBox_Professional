import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "../tools/dev-server.mjs";

async function withServer(run) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("health endpoint returns the universal envelope", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/health`);
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.ok, true);
    assert.equal(payload.meta.apiVersion, "v1");
    assert.equal(payload.data.status, "ready");
    assert.equal(payload.data.registry.trackCount, 2);
  });
});

test("track discovery is dynamic and multi-track", async () => {
  await withServer(async (baseUrl) => {
    const payload = await fetch(`${baseUrl}/api/v1/tracks`).then((response) => response.json());
    assert.equal(payload.ok, true);
    assert.deepEqual(payload.data.tracks.map((track) => track.track_id).sort(), ["QB-BSGAI-001", "QB-CX"]);
    assert.equal(new Set(payload.data.tracks.map((track) => track.academy_id)).size, 2);
  });
});

test("track discovery filters by academy without a default track", async () => {
  await withServer(async (baseUrl) => {
    const payload = await fetch(`${baseUrl}/api/v1/tracks?academyId=ACAD-BSG`).then((response) => response.json());
    assert.equal(payload.data.tracks.length, 1);
    assert.equal(payload.data.tracks[0].track_id, "QB-BSGAI-001");
  });
});

test("unknown API routes use the stable error envelope", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/not-real`);
    const payload = await response.json();
    assert.equal(response.status, 404);
    assert.equal(payload.ok, false);
    assert.equal(payload.error.code, "RESOURCE_NOT_FOUND");
  });
});

test("frontend shell is served and references modular application code", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(baseUrl);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, /QuizBox Solutions/);
    assert.match(html, /type="module" src="\.\/assets\/js\/app\.js"/);
  });
});

test("complete learner journey registers, logs in, enrolls, reads, saves and resumes", async () => {
  await withServer(async (baseUrl) => {
    const email = `learner-${Date.now()}@example.test`;
    const password = "CorrectHorseBattery42";
    const post = async (route, body) => {
      const response = await fetch(`${baseUrl}${route}`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
      });
      return {response, payload: await response.json()};
    };

    const registration = await post("/api/v1/auth/register", {email, password, displayName: "Test Learner"});
    assert.equal(registration.payload.ok, true);
    assert.ok(registration.payload.data.token);
    const firstToken = registration.payload.data.token;

    const me = await fetch(`${baseUrl}/api/v1/me?sessionToken=${encodeURIComponent(firstToken)}`).then((response) => response.json());
    assert.equal(me.data.user.email, email);
    assert.equal(me.data.user.profile.display_name, "Test Learner");

    const loggedOut = await post("/api/v1/auth/logout", {sessionToken: firstToken});
    assert.equal(loggedOut.payload.data.loggedOut, true);
    const expiredResponse = await fetch(`${baseUrl}/api/v1/me?sessionToken=${encodeURIComponent(firstToken)}`);
    assert.equal(expiredResponse.status, 401);

    const login = await post("/api/v1/auth/login", {email, password});
    assert.equal(login.payload.ok, true);
    const token = login.payload.data.token;

    const tracks = await fetch(`${baseUrl}/api/v1/tracks`).then((response) => response.json());
    assert.equal(tracks.data.tracks.length, 2);
    const courses = await fetch(`${baseUrl}/api/v1/courses?trackId=${encodeURIComponent(tracks.data.tracks[0].track_id)}`).then((response) => response.json());
    const freeCourse = courses.data.courses.find((course) => course.access_type === "FREE");
    assert.ok(freeCourse);

    const course = await fetch(`${baseUrl}/api/v1/course/${encodeURIComponent(freeCourse.course_id)}`).then((response) => response.json());
    assert.equal(course.data.course.content_available, true);
    const firstModule = course.data.course.modules[0];
    const firstLesson = firstModule.lessons[0];

    const protectedLesson = await fetch(`${baseUrl}/api/v1/lesson/${encodeURIComponent(firstLesson.lesson_id)}?courseId=${encodeURIComponent(freeCourse.course_id)}&sessionToken=${encodeURIComponent(token)}`);
    assert.equal(protectedLesson.status, 403);

    const enrollment = await post("/api/v1/enroll", {sessionToken: token, courseId: freeCourse.course_id});
    assert.equal(enrollment.payload.data.enrollment.status, "ACTIVE");

    const lesson = await fetch(`${baseUrl}/api/v1/lesson/${encodeURIComponent(firstLesson.lesson_id)}?courseId=${encodeURIComponent(freeCourse.course_id)}&sessionToken=${encodeURIComponent(token)}`).then((response) => response.json());
    assert.equal(lesson.data.lesson.content_format, "markdown");
    assert.ok(lesson.data.lesson.content.length > 100);

    const saved = await post("/api/v1/progress/update", {
      sessionToken: token,
      courseId: freeCourse.course_id,
      moduleId: firstModule.module_id,
      lessonId: firstLesson.lesson_id,
      lastPosition: 37,
      completed: false
    });
    assert.equal(saved.payload.data.progress.courses[0].last_position, 37);

    const dashboard = await fetch(`${baseUrl}/api/v1/dashboard?sessionToken=${encodeURIComponent(token)}`).then((response) => response.json());
    assert.equal(dashboard.data.dashboard.continue_learning[0].last_lesson_id, firstLesson.lesson_id);
    assert.equal(dashboard.data.dashboard.continue_learning[0].last_position, 37);

    const completed = await post("/api/v1/progress/update", {
      sessionToken: token,
      courseId: freeCourse.course_id,
      moduleId: firstModule.module_id,
      lessonId: firstLesson.lesson_id,
      lastPosition: 100,
      completed: true
    });
    assert.equal(completed.payload.data.progress.courses[0].completed_lessons, 1);
  });
});

test("premium enrollment is denied without a future entitlement service", async () => {
  await withServer(async (baseUrl) => {
    const email = `premium-${Date.now()}@example.test`;
    const register = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({email, password: "CorrectHorseBattery42", displayName: "Premium Test"})
    }).then((response) => response.json());
    const courses = await fetch(`${baseUrl}/api/v1/courses`).then((response) => response.json());
    const premium = courses.data.courses.find((course) => course.access_type === "PREMIUM");
    const response = await fetch(`${baseUrl}/api/v1/enroll`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({sessionToken: register.data.token, courseId: premium.course_id})
    });
    const payload = await response.json();
    assert.equal(response.status, 403);
    assert.equal(payload.error.code, "ENTITLEMENT_REQUIRED");
  });
});

test("each registered track exposes at least one content-ready free course", async () => {
  await withServer(async (baseUrl) => {
    const tracks = await fetch(`${baseUrl}/api/v1/tracks`).then((response) => response.json());
    for (const track of tracks.data.tracks) {
      const courses = await fetch(`${baseUrl}/api/v1/courses?trackId=${encodeURIComponent(track.track_id)}`).then((response) => response.json());
      const freeCourses = courses.data.courses.filter((course) => course.access_type === "FREE");
      assert.ok(freeCourses.length > 0, `${track.track_id} needs a free course`);
      let contentReady = false;
      for (const summary of freeCourses) {
        const course = await fetch(`${baseUrl}/api/v1/course/${encodeURIComponent(summary.course_id)}`).then((response) => response.json());
        if (course.data.course.content_available && course.data.course.modules.some((module) => module.lessons.length)) contentReady = true;
      }
      assert.equal(contentReady, true, `${track.track_id} needs a content-ready free course`);
    }
  });
});

test("Milestone 3 assessment, competency, certificate, entitlement, prompt and admin journey", async () => {
  await withServer(async (baseUrl) => {
    const post = async (route, body) => {
      const response = await fetch(`${baseUrl}${route}`, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)});
      return {response, payload: await response.json()};
    };
    const adminReg = await post("/api/v1/auth/register", {email: "admin@example.test", password: "AdminPassword42!", displayName: "Platform Admin"});
    const adminToken = adminReg.payload.data.token;
    const learnerReg = await post("/api/v1/auth/register", {email: `m3-${Date.now()}@example.test`, password: "LearnerPassword42!", displayName: "Certified Learner"});
    const learnerToken = learnerReg.payload.data.token;
    const learnerId = learnerReg.payload.data.session.user_id;

    const courses = await fetch(`${baseUrl}/api/v1/courses`).then((response) => response.json());
    const free = courses.data.courses.find((course) => course.access_type === "FREE");
    const premium = courses.data.courses.find((course) => course.access_type === "PREMIUM");
    const course = await fetch(`${baseUrl}/api/v1/course/${encodeURIComponent(free.course_id)}`).then((response) => response.json());

    await post("/api/v1/enroll", {sessionToken: learnerToken, courseId: free.course_id});
    for (const module of course.data.course.modules) {
      for (const lesson of module.lessons) {
        const saved = await post("/api/v1/progress/update", {sessionToken: learnerToken, courseId: free.course_id, moduleId: module.module_id, lessonId: lesson.lesson_id, lastPosition: 100, completed: true});
        assert.equal(saved.response.status, 200);
      }
    }

    const prompt = await post("/api/v1/prompt-labs/submit", {sessionToken: learnerToken, courseId: free.course_id, moduleId: course.data.course.modules[0].module_id, promptLabId: "M3-TEST-LAB", responseText: "Create a structured fictional response with evidence and verification gaps."});
    assert.equal(prompt.payload.data.submission.status, "SUBMITTED");

    const created = await post("/api/v1/admin/assessments", {sessionToken: adminToken, courseId: free.course_id, title: "Milestone 3 Test", passingScore: 70, maximumAttempts: 2, questions: [
      {type: "TRUE_FALSE", question: "Human verification remains required.", options: ["True", "False"], correctAnswer: "True", competencyId: "COMP-VERIFY"},
      {type: "MULTIPLE_SELECT", question: "Select safe practices.", options: ["Verify", "Minimize data", "Invent facts"], correctAnswer: ["Verify", "Minimize data"], competencyId: "COMP-SAFE"}
    ]});
    assert.equal(created.payload.data.status, "DRAFT");
    const assessmentId = created.payload.data.assessment_id;
    const published = await post("/api/v1/admin/publish", {sessionToken: adminToken, resourceType: "ASSESSMENT", resourceId: assessmentId, publish: true});
    assert.equal(published.payload.data.status, "PUBLISHED");

    const started = await post("/api/v1/assessments/start", {sessionToken: learnerToken, assessmentId});
    const responses = {};
    for (const question of started.payload.data.assessment.questions) {
      responses[question.question_id] = question.type === "MULTIPLE_SELECT" ? ["Verify", "Minimize data"] : "True";
    }
    const submitted = await post("/api/v1/assessments/submit", {sessionToken: learnerToken, attemptId: started.payload.data.attempt_id, responses});
    assert.equal(submitted.payload.data.passed, true);
    const competencies = await fetch(`${baseUrl}/api/v1/competencies?sessionToken=${encodeURIComponent(learnerToken)}`).then((response) => response.json());
    assert.ok(competencies.data.competencies.length >= 2);

    const issued = await post("/api/v1/certificates/issue", {sessionToken: learnerToken, courseId: free.course_id});
    assert.ok(issued.payload.data.certificate.verification_code);
    const verified = await fetch(`${baseUrl}/api/v1/certificates/verify/${issued.payload.data.certificate.verification_code}`).then((response) => response.json());
    assert.equal(verified.payload?.ok ?? verified.ok, true);
    assert.equal((verified.payload?.data ?? verified.data).valid, true);

    const denied = await post("/api/v1/enroll", {sessionToken: learnerToken, courseId: premium.course_id});
    assert.equal(denied.response.status, 403);
    const entitlement = await post("/api/v1/admin/entitlements", {sessionToken: adminToken, userId: learnerId, courseId: premium.course_id, source: "TEST"});
    assert.equal(entitlement.payload.data.entitlement.status, "ACTIVE");
    const entitledEnrollment = await post("/api/v1/enroll", {sessionToken: learnerToken, courseId: premium.course_id});
    assert.equal(entitledEnrollment.response.status, 200);

    const admin = await fetch(`${baseUrl}/api/v1/admin/summary?sessionToken=${encodeURIComponent(adminToken)}`).then((response) => response.json());
    assert.ok(admin.data.admin.assessments.length >= 1);
    assert.ok(admin.data.admin.certificates.length >= 1);
  });
});
