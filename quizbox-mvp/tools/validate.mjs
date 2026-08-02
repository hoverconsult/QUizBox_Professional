import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspaceRoot = path.resolve(projectRoot, "..");
const registry = JSON.parse(await readFile(path.join(workspaceRoot, "platform-contracts/v1/registries/GLOBAL_CONTENT_REGISTRY.json"), "utf8"));

if (registry.invariants.default_track_id !== null) throw new Error("Global registry must not define a default track.");
if (new Set(registry.tracks.map((track) => track.track_id)).size !== registry.tracks.length) throw new Error("Duplicate track IDs.");

const frontendFiles = [
  "frontend/index.html",
  "frontend/assets/js/app.js",
  "frontend/assets/js/api-client.js",
  "frontend/assets/js/runtime-config.js"
];
const frontendSource = (await Promise.all(frontendFiles.map((file) => readFile(path.join(projectRoot, file), "utf8")))).join("\n");
const academyIds = registry.academies.map((academy) => academy.academy_id);
const trackIds = registry.tracks.map((track) => track.track_id);
const courseIds = [];
for (const track of registry.tracks) {
  const catalogue = JSON.parse(await readFile(path.join(workspaceRoot, track.catalogue_source), "utf8"));
  courseIds.push(...catalogue.courses.map((course) => course.course_id));
}
for (const identifier of [...academyIds, ...trackIds, ...courseIds]) {
  if (frontendSource.includes(identifier)) throw new Error(`Frontend hard-codes registered identifier ${identifier}.`);
}
for (const file of frontendFiles.filter((name) => name.endsWith(".js"))) {
  const result = spawnSync(process.execPath, ["--check", path.join(projectRoot, file)], {encoding: "utf8"});
  if (result.status !== 0) throw new Error(`${file} syntax check failed:\n${result.stderr}`);
}

const gsDir = path.join(projectRoot, "apps-script");
const gsFiles = (await readdir(gsDir)).filter((name) => name.endsWith(".gs"));
let appsScriptSource = "";
for (const name of gsFiles) {
  const source = await readFile(path.join(gsDir, name), "utf8");
  appsScriptSource += `${source}\n`;
  const result = spawnSync(process.execPath, ["--check"], {
    input: source,
    encoding: "utf8"
  });
  if (result.status !== 0) throw new Error(`${name} syntax check failed:\n${result.stderr}`);
}
for (const identifier of [...academyIds, ...trackIds, ...courseIds]) {
  if (appsScriptSource.includes(identifier)) throw new Error(`Apps Script hard-codes registered identifier ${identifier}.`);
}
if (/DriveApp\.get(?:File|Folder)ById\(['"][^'"]+['"]\)/.test(appsScriptSource)) {
  throw new Error("Apps Script hard-codes a Drive ID.");
}

const forbiddenFiles = ["Enterprise.gs", "Analytics.gs", "Leaderboards.gs", "EmailAutomation.gs", "AiEvaluation.gs"];
const presentForbidden = forbiddenFiles.filter((name) => gsFiles.includes(name));
if (presentForbidden.length) throw new Error(`Out-of-scope Apps Script modules found: ${presentForbidden.join(", ")}`);

process.stdout.write(`PASS: ${registry.tracks.length} registry tracks, no default track\n`);
process.stdout.write(`PASS: frontend and Apps Script contain no registered academy, track, or course ID constants\n`);
process.stdout.write("PASS: frontend JavaScript modules pass syntax checks\n");
process.stdout.write(`PASS: ${gsFiles.length} Apps Script modules pass JavaScript syntax checks\n`);
process.stdout.write("PASS: no hard-coded Drive IDs\n");
process.stdout.write("PASS: excluded Milestone 3 domain modules are absent\n");
