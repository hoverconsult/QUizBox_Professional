export class ApiError extends Error {
  constructor(message, code = "INTERNAL_ERROR", requestId = null) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.requestId = requestId;
  }
}

export class ApiClient {
  constructor(config) {
    this.baseUrl = String(config.apiBaseUrl || "").replace(/\/$/, "");
    this.timeoutMs = Number(config.apiTimeoutMs || 8000);
  }

  buildUrl(route, query = {}) {
    if (!this.baseUrl) throw new ApiError("API URL is not configured.", "API_NOT_CONFIGURED");
    const isAppsScript = /script\.google\.com|script\.googleusercontent\.com/i.test(this.baseUrl);
    const url = new URL(this.baseUrl, window.location.href);
    if (isAppsScript) url.searchParams.set("route", route);
    else url.pathname = `${url.pathname.replace(/\/$/, "")}${route}`;
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
    });
    return url;
  }

  async get(route, query) {
    return this.request("GET", route, {query});
  }

  async post(route, body = {}) {
    return this.request("POST", route, {body});
  }

  async request(method, route, {query = {}, body = {}} = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const token = sessionStorageAdapter.getToken();
      const requestQuery = method === "GET" && token ? {...query, sessionToken: token} : query;
      const requestBody = method === "POST" && token ? {...body, sessionToken: token} : body;
      const response = await fetch(this.buildUrl(route, requestQuery), {
        method,
        headers: { Accept: "application/json", ...(method === "POST" ? {"Content-Type": "text/plain;charset=utf-8"} : {}) },
        body: method === "POST" ? JSON.stringify(requestBody) : undefined,
        signal: controller.signal,
        cache: "no-store"
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new ApiError(payload?.error?.message || "Request failed.", payload?.error?.code, payload?.requestId);
      }
      if (payload?.meta?.renewedToken) sessionStorageAdapter.setToken(payload.meta.renewedToken);
      return payload;
    } catch (error) {
      if (error.name === "AbortError") throw new ApiError("The platform API timed out.", "API_TIMEOUT");
      if (error instanceof ApiError) throw error;
      throw new ApiError("The platform API is unavailable.", "API_UNAVAILABLE");
    } finally {
      clearTimeout(timeout);
    }
  }

  health() { return this.get("/api/v1/health"); }
  academies() { return this.get("/api/v1/academies"); }
  tracks(academyId = "") { return this.get("/api/v1/tracks", {academyId}); }
  courses(trackId = "") { return this.get("/api/v1/courses", {trackId}); }
  course(courseId) { return this.get(`/api/v1/course/${encodeURIComponent(courseId)}`); }
  lesson(courseId, lessonId) { return this.get(`/api/v1/lesson/${encodeURIComponent(lessonId)}`, {courseId}); }
  register(data) { return this.post("/api/v1/auth/register", data); }
  login(data) { return this.post("/api/v1/auth/login", data); }
  logout() { return this.post("/api/v1/auth/logout"); }
  reset(email) { return this.post("/api/v1/auth/reset", {email}); }
  me() { return this.get("/api/v1/me"); }
  enroll(courseId, action = "ENROLL") { return this.post("/api/v1/enroll", {courseId, action}); }
  progress() { return this.get("/api/v1/progress"); }
  updateProgress(data) { return this.post("/api/v1/progress/update", data); }
  dashboard() { return this.get("/api/v1/dashboard"); }
  assessments(courseId) { return this.get("/api/v1/assessments", {courseId}); }
  startAssessment(assessmentId) { return this.post("/api/v1/assessments/start", {assessmentId}); }
  submitAssessment(attemptId, responses) { return this.post("/api/v1/assessments/submit", {attemptId, responses}); }
  competencies() { return this.get("/api/v1/competencies"); }
  issueCertificate(courseId) { return this.post("/api/v1/certificates/issue", {courseId}); }
  verifyCertificate(code) { return this.get(`/api/v1/certificates/verify/${encodeURIComponent(code)}`); }
  submitPromptLab(data) { return this.post("/api/v1/prompt-labs/submit", data); }
  promptHistory(courseId = "") { return this.get("/api/v1/prompt-labs/history", {courseId}); }
  adminSummary() { return this.get("/api/v1/admin/summary"); }
  adminCreateAssessment(data) { return this.post("/api/v1/admin/assessments", data); }
  adminPublish(data) { return this.post("/api/v1/admin/publish", data); }
  grantEntitlement(data) { return this.post("/api/v1/admin/entitlements", data); }
}

export const sessionStorageAdapter = {
  key: "quizbox.session.v1",
  getToken() {
    try { return JSON.parse(localStorage.getItem(this.key) || "{}").token || ""; } catch { return ""; }
  },
  set(session) { localStorage.setItem(this.key, JSON.stringify(session)); },
  setToken(token) {
    const current = this.get();
    this.set({...current, token});
  },
  get() {
    try { return JSON.parse(localStorage.getItem(this.key) || "{}"); } catch { return {}; }
  },
  clear() { localStorage.removeItem(this.key); }
};
