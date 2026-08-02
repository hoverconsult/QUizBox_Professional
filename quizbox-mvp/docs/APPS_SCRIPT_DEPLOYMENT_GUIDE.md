# QuizBox Apps Script Deployment Guide

This guide prepares the existing modular Apps Script backend for deployment. It
does not authorize or perform a deployment.

## 1. Resource inventory

Record the environment-specific values before the first push. IDs must remain
in Script Properties, never in source files.

| Resource | Required value | Current repository state |
|---|---|---|
| Apps Script project | Script ID from **Project Settings > IDs** | Not supplied; a deployment ID cannot replace it |
| Datastore | Google Sheet ID from `/spreadsheets/d/{ID}/edit` | Not present locally |
| Global Content Registry | Drive file ID for `GLOBAL_CONTENT_REGISTRY.json` | Not present locally |
| Drive Content Registry | Drive file ID for the approved Drive registry JSON | Not present locally |
| Track catalogues | JSON map of track IDs to Drive file IDs | Not present locally |
| Course content | JSON map of course IDs to Drive folder IDs | Not present locally |

The supplied web-app deployment ID is
`AKfycbyBly_r-8KmbbB97oaUANBjBOAedps9sdfXJ6UAxT8u6tMSNk967tqV1bltYo6yE7HI4w`.
It is not the immutable Apps Script project Script ID used by clasp.

## 2. Script Properties

Set these in **Project Settings > Script Properties**. Use
`script-properties.example.json` only as a shape reference; do not commit real
IDs, administrator addresses, or the password pepper.

| Property | Requirement | Format and purpose |
|---|---|---|
| `QB_ENV` | Optional | `development`, `staging`, or `production`; defaults to `development` |
| `QB_SPREADSHEET_ID` | Required | Google Sheet ID used by the datastore |
| `QB_GLOBAL_REGISTRY_FILE_ID` | Required | Drive file ID for the Global Content Registry |
| `QB_DRIVE_REGISTRY_FILE_ID` | Required | Drive file ID for the Drive Content Registry |
| `QB_COURSE_CATALOGUE_FILE_IDS` | Required for catalogue discovery | JSON object mapping `track_id` to Drive file ID |
| `QB_COURSE_FOLDER_IDS` | Required for playable content | JSON object mapping `course_id` to Drive folder ID |
| `QB_PASSWORD_PEPPER` | Required for authentication | High-entropy secret generated outside source control |
| `QB_ADMIN_EMAILS` | Required for Admin MVP | JSON array of normalized administrator email addresses |
| `QB_REGISTRY_CACHE_SECONDS` | Optional | Integer from 30 through 21600; defaults to 300 |

Example map shapes:

```json
{"TRACK_ID":"DRIVE_FILE_ID"}
```

```json
{"COURSE_ID":"DRIVE_FOLDER_ID"}
```

## 3. OAuth scopes

`apps-script/appsscript.json` declares the minimum scopes used by the current
source:

| Scope | Source use |
|---|---|
| `https://www.googleapis.com/auth/drive.readonly` | Read registries, course manifests, modules, and lesson content |
| `https://www.googleapis.com/auth/spreadsheets` | Initialize and read/write the platform datastore |
| `https://www.googleapis.com/auth/userinfo.email` | Record the effective deployer identity during setup and registry activation |

The project uses built-in `PropertiesService`, `CacheService`, `LockService`,
`ContentService`, and `Utilities`; no external-request scope or advanced Google
service is currently required.

## 4. Prepare clasp

Prerequisites are Node.js 18 or later, a Google account with edit access to the
Apps Script project, and clasp available either globally or through `npx`.

1. Open the target Apps Script project.
2. Copy its **Script ID** from **Project Settings > IDs**.
3. From `quizbox-mvp`, copy `.clasp.json.example` to `.clasp.json`.
4. Replace `REPLACE_WITH_SCRIPT_ID_FROM_PROJECT_SETTINGS` in `.clasp.json`.
5. Keep `rootDir` as `apps-script`. Do not put the deployment ID in `scriptId`.
6. Authenticate and inspect the exact push set:

```powershell
npx @google/clasp login
npx @google/clasp status
npm run audit:apps-script
npm run check
npm test
```

7. Review differences against the remote project before pushing:

```powershell
npx @google/clasp pull --rootDir .clasp-remote-review
```

Use a disposable review directory and manually compare it with `apps-script`.
Do not overwrite the local production-ready Milestone 2/3 source. A clasp push
replaces the online project source as a unit.

8. Only after the Script ID, target ownership, and diff are verified:

```powershell
npx @google/clasp push
```

`clasp.json` is the checked-in configuration template requested for review.
`.clasp.json.example` is the copy source for the active, uncommitted
`.clasp.json`. `.claspignore` restricts the push to `.gs` modules and
`appsscript.json`.

## 5. Initialize Google Sheets and Drive

1. Create or select the environment Sheet and set `QB_SPREADSHEET_ID`.
2. Confirm the deploying account can edit the Sheet.
3. Upload/select both registry JSON files and all catalogue/course content.
4. Confirm the deploying account can read every configured Drive file/folder.
5. Set the remaining Script Properties.
6. In the Apps Script editor, run `runInitialSetup()` and grant the declared
   scopes.
7. Run `runInitialSetup()` again. It must not create duplicate sheets or
   migration rows.
8. Run `refreshGlobalContentRegistry()`.
9. Run `runBootstrapHealthCheck()` and confirm datastore and registry readiness.

## 6. Deploy the web app

These steps are deliberately manual:

1. Select **Deploy > New deployment**.
2. Choose **Web app**.
3. Add a versioned description.
4. Set **Execute as** to the deploying user.
5. Set access to the audience required by the public QuizBox API. The current
   manifest is `ANYONE_ANONYMOUS`; retain it only after confirming the
   server-side session and entitlement controls are acceptable.
6. Select **Deploy**, grant scopes, and record the new `/exec` URL.
7. Do not use the `/dev` test URL in frontend production configuration.
8. Verify:

```text
GET {execUrl}?route=/api/v1/health
GET {execUrl}?route=/api/v1/academies
GET {execUrl}?route=/api/v1/tracks
```

9. Configure the tested `/exec` URL in
`frontend/assets/js/runtime-config.js`.
10. Execute the Milestone 2 regression and Milestone 3 acceptance paths before
    promoting the deployment.

## 7. Rollback

Keep the previous Apps Script deployment active until acceptance passes.
Because deployments point to immutable versions, rollback means reselecting or
redeploying the last accepted version and restoring the previous frontend API
URL if it changed. Back up the datastore Sheet before initialization or schema
changes.
