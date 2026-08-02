# QuizBox MVP — Sprint 1 + Milestones 2–3

Track-agnostic executable platform built against Universal Platform Contracts
v1. It contains:

- a static, mobile-first PWA shell;
- a centralized API client;
- a local development adapter for connectivity testing;
- a modular Apps Script bootstrap;
- idempotent Google Sheets datastore setup;
- a Drive-backed Global Content Registry loader;
- `/api/v1/health`, `/api/v1/academies`, and `/api/v1/tracks`.
- registration, login, logout, session persistence/renewal, reset skeleton, and
  learner profile;
- dynamic course/module/lesson loading;
- enrollment, progress aggregation, dashboard, and continue learning.

Milestone 3 adds assessments, competencies, certificates, entitlements,
commercial records, Prompt Lab submissions, and basic administration.
Enterprise, analytics, leaderboards, email automation, and AI prompt evaluation
remain absent.

## Local run

```powershell
npm test
npm run check
npm run dev
```

Open `http://localhost:4173`. The development server exposes the same response
envelope and discovery paths as Apps Script.

## Apps Script bootstrap

1. Create a standalone Apps Script project.
2. Copy the files from `apps-script/` and set the manifest.
3. Create a Google Sheet and place its ID in Script Property
   `QB_SPREADSHEET_ID`.
4. Upload the approved
   `platform-contracts/v1/registries/GLOBAL_CONTENT_REGISTRY.json` to Drive and
   put its file ID in `QB_GLOBAL_REGISTRY_FILE_ID`.
5. Upload the approved Drive Content Registry and set
   `QB_DRIVE_REGISTRY_FILE_ID`.
6. Set `QB_COURSE_CATALOGUE_FILE_IDS` to a JSON object mapping each registered
   track ID to its uploaded catalogue file ID.
7. Set `QB_COURSE_FOLDER_IDS` to a JSON object mapping each course ID with
   available content to its Drive folder ID.
8. Set a high-entropy `QB_PASSWORD_PEPPER`.
9. Optionally set `QB_ENV` and `QB_REGISTRY_CACHE_SECONDS`.
10. Run `runInitialSetup()`.
11. Run `refreshGlobalContentRegistry()`.
12. Run `runBootstrapHealthCheck()`.
13. Deploy as a web app and use the `/exec` URL in
   `frontend/assets/js/runtime-config.js`.

Apps Script web apps support query routing everywhere:

```text
GET {execUrl}?route=/api/v1/health
GET {execUrl}?route=/api/v1/tracks
GET {execUrl}?route=/api/v1/academies
```

See `docs/MILESTONE_2_DEPLOYMENT.md` for identity/content configuration and
live acceptance tests.

Path routing is also recognized when the deployment supplies `e.pathInfo`.

## Deployment state

Local: verified.  
Apps Script/Sheets/Drive: source-ready, not deployed or live-verified until real
Google resource IDs and a web-app deployment are configured.
