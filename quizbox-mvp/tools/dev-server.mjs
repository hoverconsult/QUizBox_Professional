import { createServer as createHttpServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LocalPlatform } from "./local-platform.mjs";

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(toolsDir, "..");
const workspaceRoot = path.resolve(projectRoot, "..");
const frontendRoot = path.join(projectRoot, "frontend");
const registryPath = path.join(workspaceRoot, "platform-contracts", "v1", "registries", "GLOBAL_CONTENT_REGISTRY.json");
const platform = new LocalPlatform(workspaceRoot);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function envelope(data, requestId) {
  return { ok: true, data, error: null, requestId, meta: { apiVersion: "v1" } };
}

function failure(code, message, status, requestId) {
  return {
    status,
    payload: {
      ok: false,
      data: null,
      error: { code, message, details: null },
      requestId,
      meta: { apiVersion: "v1", status }
    }
  };
}

async function handleApi(request, url, requestId) {
  const body = request.method === "POST" ? await readBody(request) : {};
  const token = body.sessionToken || url.searchParams.get("sessionToken") || "";
  const registry = await platform.registry();
  if (url.pathname === "/api/v1/health") {
    return {
      status: 200,
      payload: envelope({
        service: "quizbox-platform-api",
        status: "ready",
        environment: "local",
        apiVersion: "v1",
        schemaVersion: "quizbox.sheets.v1",
        registry: { configured: true, ready: true, trackCount: registry.tracks.length, errorCode: null },
        datastore: { configured: false },
        timestamp: new Date().toISOString()
      }, requestId)
    };
  }
  if (url.pathname === "/api/v1/academies") {
    return { status: 200, payload: envelope({ academies: await platform.academies() }, requestId) };
  }
  if (url.pathname === "/api/v1/tracks") {
    return {status: 200, payload: envelope({tracks: await platform.tracks(url.searchParams.get("academyId") || "")}, requestId)};
  }
  if (url.pathname === "/api/v1/courses") return {status: 200, payload: envelope({courses: await platform.courses(url.searchParams.get("trackId") || "")}, requestId)};
  if (url.pathname.startsWith("/api/v1/course/")) return {status: 200, payload: envelope({course: await platform.course(decodeURIComponent(url.pathname.slice("/api/v1/course/".length)))}, requestId)};
  if (url.pathname.startsWith("/api/v1/lesson/")) {
    const context = platform.requireSession(token);
    platform.requireEnrollment(context.user.user_id, url.searchParams.get("courseId"));
    return {status: 200, payload: envelope({lesson: await platform.lesson(url.searchParams.get("courseId"), decodeURIComponent(url.pathname.slice("/api/v1/lesson/".length)))}, requestId)};
  }
  if (url.pathname === "/api/v1/auth/register" && request.method === "POST") return {status: 200, payload: envelope(platform.register(body), requestId)};
  if (url.pathname === "/api/v1/auth/login" && request.method === "POST") return {status: 200, payload: envelope(platform.login(body), requestId)};
  if (url.pathname === "/api/v1/auth/logout" && request.method === "POST") return {status: 200, payload: envelope(platform.logout(token), requestId)};
  if (url.pathname === "/api/v1/auth/reset" && request.method === "POST") return {status: 200, payload: envelope({accepted: true, deliveryImplemented: false}, requestId)};
  if (url.pathname === "/api/v1/me") return {status: 200, payload: envelope({user: platform.me(token)}, requestId)};
  if (url.pathname === "/api/v1/enroll" && request.method === "POST") return {status: 200, payload: envelope(await platform.enroll(token, body), requestId)};
  if (url.pathname === "/api/v1/progress/update" && request.method === "POST") return {status: 200, payload: envelope({progress: await platform.updateProgress(token, body)}, requestId)};
  if (url.pathname === "/api/v1/progress") { const context = platform.requireSession(token); return {status: 200, payload: envelope({progress: await platform.progressSummary(context.user.user_id)}, requestId)}; }
  if (url.pathname === "/api/v1/dashboard") return {status: 200, payload: envelope({dashboard: await platform.dashboard(token)}, requestId)};
  if (url.pathname === "/api/v1/assessments") return {status: 200, payload: envelope({assessments: platform.listAssessments(token, url.searchParams.get("courseId"))}, requestId)};
  if (url.pathname === "/api/v1/assessments/start" && request.method === "POST") return {status: 200, payload: envelope(platform.startAssessment(token, body.assessmentId), requestId)};
  if (url.pathname === "/api/v1/assessments/submit" && request.method === "POST") return {status: 200, payload: envelope(platform.submitAssessment(token, body), requestId)};
  if (url.pathname === "/api/v1/competencies") { const context = platform.requireSession(token); return {status: 200, payload: envelope({competencies: platform.competencies.filter((item) => item.user_id === context.user.user_id)}, requestId)}; }
  if (url.pathname === "/api/v1/certificates/issue" && request.method === "POST") return {status: 200, payload: envelope({certificate: await platform.issueCertificate(token, body.courseId)}, requestId)};
  if (url.pathname.startsWith("/api/v1/certificates/verify/")) return {status: 200, payload: envelope(platform.verifyCertificate(decodeURIComponent(url.pathname.slice("/api/v1/certificates/verify/".length))), requestId)};
  if (url.pathname === "/api/v1/prompt-labs/submit" && request.method === "POST") return {status: 200, payload: envelope({submission: platform.submitPrompt(token, body)}, requestId)};
  if (url.pathname === "/api/v1/prompt-labs/history") { const context = platform.requireSession(token); return {status: 200, payload: envelope({submissions: platform.promptSubmissions.filter((item) => item.user_id === context.user.user_id)}, requestId)}; }
  if (url.pathname === "/api/v1/admin/assessments" && request.method === "POST") return {status: 200, payload: envelope(platform.createAssessment(token, body), requestId)};
  if (url.pathname === "/api/v1/admin/publish" && request.method === "POST") return {status: 200, payload: envelope(platform.publish(token, body), requestId)};
  if (url.pathname === "/api/v1/admin/entitlements" && request.method === "POST") return {status: 200, payload: envelope({entitlement: platform.grantEntitlement(token, body)}, requestId)};
  if (url.pathname === "/api/v1/admin/summary") return {status: 200, payload: envelope({admin: platform.adminSummary(token)}, requestId)};
  if (url.pathname === "/api/v1/commercial/paystack/interface" && request.method === "POST") return {status: 200, payload: envelope({provider: "PAYSTACK", implemented: false, product_id: body.productId || null}, requestId)};
  return failure("RESOURCE_NOT_FOUND", "The requested API route does not exist.", 404, requestId);
}

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

async function serveStatic(urlPath, response) {
  const requested = urlPath === "/" ? "/index.html" : urlPath;
  const candidate = path.resolve(frontendRoot, `.${decodeURIComponent(requested)}`);
  if (!candidate.startsWith(frontendRoot) || !existsSync(candidate)) return false;
  const body = await readFile(candidate);
  response.writeHead(200, {
    "Content-Type": contentTypes[path.extname(candidate)] || "application/octet-stream",
    "Cache-Control": candidate.endsWith("runtime-config.js") ? "no-store" : "public, max-age=60"
  });
  response.end(body);
  return true;
}

export function createServer() {
  return createHttpServer(async (request, response) => {
    const requestId = `req_${crypto.randomUUID().replaceAll("-", "")}`;
    try {
      const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
      if (url.pathname.startsWith("/api/")) {
        const result = await handleApi(request, url, requestId);
        response.writeHead(result.status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        response.end(JSON.stringify(result.payload));
        return;
      }
      if (await serveStatic(url.pathname, response)) return;
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
    } catch (error) {
      const result = failure(error.code || "INTERNAL_ERROR", error.status ? error.message : "The platform could not complete this request.", error.status || 500, requestId);
      response.writeHead(result.status, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify(result.payload));
    }
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.QB_DEV_PORT || 4173);
  createServer().listen(port, "127.0.0.1", () => {
    process.stdout.write(`QuizBox MVP running at http://127.0.0.1:${port}\n`);
  });
}
