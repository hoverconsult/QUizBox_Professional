import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(projectRoot, "apps-script");
const files = (await readdir(sourceDir)).filter((name) => name.endsWith(".gs")).sort();
const definitions = new Map();
const globalVariables = new Map();
const calledInternal = new Set();

for (const file of files) {
  const source = await readFile(path.join(sourceDir, file), "utf8");
  for (const match of source.matchAll(/^\s*function\s+([A-Za-z_$][\w$]*)\s*\(/gm)) {
    const locations = definitions.get(match[1]) || [];
    locations.push(file);
    definitions.set(match[1], locations);
  }
  for (const match of source.matchAll(/^var\s+([A-Za-z_$][\w$]*)\s*=/gm)) {
    const locations = globalVariables.get(match[1]) || [];
    locations.push(file);
    globalVariables.set(match[1], locations);
  }
  for (const match of source.matchAll(/\b([A-Za-z_$][\w$]*_)\s*\(/g)) {
    calledInternal.add(match[1]);
  }
}

const duplicateFunctions = [...definitions].filter(([, locations]) => locations.length > 1);
const duplicateGlobals = [...globalVariables].filter(([, locations]) => locations.length > 1);
const unresolvedInternal = [...calledInternal].filter((name) => !definitions.has(name)).sort();
const entryPoints = ["doGet", "doPost"];
const missingEntryPoints = entryPoints.filter((name) => !definitions.has(name));
const duplicateEntryPoints = entryPoints.filter((name) => (definitions.get(name) || []).length !== 1);

const requestedConfig = JSON.parse(await readFile(path.join(projectRoot, "clasp.json"), "utf8"));
const orderedGs = requestedConfig.filePushOrder
  .filter((name) => name.endsWith(".gs"))
  .map((name) => path.basename(name));
const unorderedFiles = files.filter((name) => !orderedGs.includes(name));
const staleOrderEntries = orderedGs.filter((name) => !files.includes(name));

console.log(`Apps Script modules (${files.length}):`);
for (const file of files) console.log(`- ${file}`);
console.log(`Functions: ${definitions.size}; global variables: ${globalVariables.size}`);

const failures = [];
if (duplicateFunctions.length) failures.push(`duplicate functions: ${JSON.stringify(duplicateFunctions)}`);
if (duplicateGlobals.length) failures.push(`duplicate global variables: ${JSON.stringify(duplicateGlobals)}`);
if (unresolvedInternal.length) failures.push(`unresolved internal calls: ${unresolvedInternal.join(", ")}`);
if (missingEntryPoints.length) failures.push(`missing entry points: ${missingEntryPoints.join(", ")}`);
if (duplicateEntryPoints.length) failures.push(`entry points not defined exactly once: ${duplicateEntryPoints.join(", ")}`);
if (unorderedFiles.length) failures.push(`modules missing from filePushOrder: ${unorderedFiles.join(", ")}`);
if (staleOrderEntries.length) failures.push(`stale filePushOrder entries: ${staleOrderEntries.join(", ")}`);
if (new Set(orderedGs).size !== orderedGs.length) failures.push("duplicate filePushOrder entries");

if (failures.length) {
  for (const failure of failures) console.error(`FAIL: ${failure}`);
  process.exitCode = 1;
} else {
  console.log("PASS: no duplicate functions or global variables");
  console.log("PASS: every internal helper call resolves to one declared function");
  console.log("PASS: doGet and doPost are each declared exactly once");
  console.log("PASS: clasp filePushOrder includes every Apps Script module exactly once");
}
