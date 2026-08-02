# Milestone 2 Deployment Guide

## Required Script Properties

| Property | Value |
|---|---|
| `QB_ENV` | development, staging, or production |
| `QB_SPREADSHEET_ID` | Environment-specific datastore Sheet |
| `QB_GLOBAL_REGISTRY_FILE_ID` | Approved Global Content Registry JSON |
| `QB_DRIVE_REGISTRY_FILE_ID` | Approved Google Drive Content Registry JSON |
| `QB_COURSE_CATALOGUE_FILE_IDS` | JSON object: track ID to catalogue file ID |
| `QB_COURSE_FOLDER_IDS` | JSON object: course ID to Drive course folder ID |
| `QB_PASSWORD_PEPPER` | High-entropy secret, never committed |
| `QB_REGISTRY_CACHE_SECONDS` | Optional, 30–21600 |

Example shapes use placeholders only:

```json
{"TRACK_ID":"DRIVE_FILE_ID"}
```

```json
{"COURSE_ID":"DRIVE_FOLDER_ID"}
```

## Safe deployment order

1. Back up the environment Sheet.
2. Copy the modular Apps Script files and manifest.
3. Set all Script Properties.
4. Run `runInitialSetup()` twice; the second run must not add duplicate sheets
   or migration rows.
5. Run `refreshGlobalContentRegistry()`.
6. Run `runBootstrapHealthCheck()` and confirm datastore/registry readiness.
7. Deploy a new staging web-app version.
8. Configure the staging `/exec` URL in frontend runtime config.
9. Test register, logout, login, discovery, free enrollment, course, lesson,
   scroll position, completion, return/resume, and unenroll.
10. Confirm premium enrollment returns `ENTITLEMENT_REQUIRED`.
11. Confirm answer-key/private paths never appear in responses.
12. Promote only the tested deployment version.

## Drive expectations

Each configured course folder contains `course_manifest.json`, `modules.json`,
and lesson files referenced by the module index. The loader rejects missing
files, unsafe relative paths, and manifest/course ID mismatches.

## Not yet live-verified

No Google Sheet, Drive registry, Script Properties, or Apps Script deployment
was available in the local workspace. Local verification does not certify Apps
Script CORS behavior, quotas, permissions, or production session transport.

