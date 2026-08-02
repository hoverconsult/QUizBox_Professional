# Apps Script Deployment Readiness Report

Date: 2026-07-24  
Scope: `quizbox-mvp/apps-script` and deployment preparation only  
Deployment performed: **No**

## Executive result

**NOT READY FOR FIRST `clasp push`**

The local source is structurally ready and passes static/module validation, but
the target project is not safely addressable until its immutable Script ID is
provided. The supplied live URL currently returns an Apps Script error:
`Script function not found: doGet`. Real Sheet/Drive configuration and hosted
runtime acceptance also remain unverified.

## Apps Script module inventory

| File | Primary responsibility |
|---|---|
| `Admin.gs` | Admin assessment creation, publishing, summary |
| `Assessments.gs` | Assessment delivery and scoring |
| `Audit.gs` | Audit logging |
| `Auth.gs` | Registration, login, sessions, reset skeleton |
| `Certificates.gs` | Certificate issue and public verification |
| `Code.gs` | `doGet` and `doPost` web-app entry points |
| `Commercial.gs` | Entitlements, purchases, payment interface |
| `Competencies.gs` | Competency score updates and retrieval |
| `Config.gs` | Constants and Script Property loading |
| `Courses.gs` | Catalogue and Drive-backed course/lesson loading |
| `Dashboard.gs` | Learner dashboard aggregation |
| `Enrollments.gs` | Enrollment lifecycle and access checks |
| `Progress.gs` | Lesson and aggregate progress |
| `PromptLabs.gs` | Prompt Lab submissions and history |
| `Registry.gs` | Global Content Registry load/validation/projection |
| `Response.gs` | API response envelope |
| `Router.gs` | GET/POST route dispatch |
| `Setup.gs` | Idempotent datastore bootstrap and health check |
| `SheetsStore.gs` | Sheet schema and data access |
| `Users.gs` | Current-user projection |
| `Utils.gs` | Shared validation, hashing, parsing, IDs |

Total: **21 `.gs` files**.

## Verification matrix

| Check | Result | Evidence |
|---|---|---|
| Modular source inventory | PASS | 21 `.gs` files found |
| Duplicate functions | PASS | Static declaration audit found none |
| Duplicate global variables | PASS | Static top-level `var` audit found none |
| Internal module references | PASS | Every called underscore-suffixed helper resolves |
| Web-app entry points | PASS (local) | `doGet` and `doPost` each declared once in `Code.gs` |
| JavaScript syntax | PASS | Every `.gs` file passes `node --check` through `npm run check` |
| Clasp push set | PASS (template) | Every `.gs` file appears once in `filePushOrder`; ignore rules restrict source |
| Manifest | PASS (local) | V8, web-app settings, explicit least-privilege scopes |
| Script Properties documentation | PASS | All nine keys in `Config.gs` documented |
| Hard-coded content/Drive IDs | PASS | Existing validation finds no registered academy/track/course constants or Drive IDs |
| Existing automated tests | PASS | Local suite passes; hosted services are mocked/local |
| Supplied deployment health | FAIL | HTTP 200 error page reports `Script function not found: doGet` |
| Target Script ID | BLOCKED | Not supplied and cannot be derived from the deployment ID |
| Clasp executable | PASS | `npx @google/clasp --version` returned `3.3.0` |
| Google resource IDs | BLOCKED | Sheet, registry, catalogue, and course-folder IDs are not present locally |
| Hosted authorization/data access | UNVERIFIED | Requires target project, Script Properties, OAuth grant, Sheet and Drive access |

## Module reference conclusion

Apps Script uses one shared global namespace rather than imports. Source file
order is not required for function resolution, but `filePushOrder` has been
made explicit for deterministic review. No duplicate declared function or
top-level global was detected. All private/internal calls using the repository
convention `name_()` resolve to a declaration, and both web-app entry points
exist exactly once locally.

## Prepared artifacts

- `clasp.json`: checked-in configuration template with deterministic push order.
- `.clasp.json.example`: safe template for the active clasp project file.
- `.claspignore`: permits only Apps Script source and manifest files.
- `script-properties.example.json`: placeholder-only property shape.
- `apps-script/appsscript.json`: explicit OAuth scopes added.
- `tools/audit-apps-script.mjs`: repeatable inventory, duplicate, reference,
  entry-point, and push-order audit.
- `docs/APPS_SCRIPT_DEPLOYMENT_GUIDE.md`: resource, property, scope, push,
  initialization, deployment, and rollback instructions.

## Remaining blockers before first `clasp push`

1. Obtain the immutable Apps Script **Script ID** from the intended project’s
   Project Settings. Confirm it is the project behind the supplied deployment.
2. Create the active `.clasp.json` from `.clasp.json.example` and insert that
   Script ID.
3. Authenticate clasp and inspect the target with `clasp status` and a
   non-destructive remote review. The present `/exec` response suggests the
   supplied deployment is stale, points to a different project, or lacks the
   local `Code.gs`.
4. Confirm edit authority for the Apps Script project and read/write authority
   for the datastore Sheet.
5. Record the real Sheet ID and all required Drive file/folder IDs as Script
   Properties. None can be certified from this checkout.
6. Use the validated `npx @google/clasp` path and review the full replacement
   set before pushing.

## Blockers after push but before deployment

1. Set all required Script Properties, including a newly generated password
   pepper and administrator list.
2. Grant the three declared OAuth scopes to the deploying account.
3. Run the idempotent Sheet bootstrap twice, refresh the Global Content
   Registry, and pass the Apps Script health check.
4. Validate Drive integrity and permissions against the real content.
5. Create a new versioned web-app deployment and complete hosted Milestone 2
   regression plus Milestone 3 acceptance tests.

No deployment, Script Property mutation, Sheet mutation, Drive mutation, or
`clasp push` was performed during this readiness audit.
