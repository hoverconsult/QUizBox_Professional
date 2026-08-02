# Sprint 1 Delivery Record

## Delivered

- Static, responsive PWA shell.
- Central API client and runtime configuration.
- Local development adapter using the approved Global Content Registry.
- Modular Apps Script bootstrap.
- Idempotent Sheet setup for `Academies`, `LearningTracks`, `RegistryState`, and
  `SchemaMigrations`.
- Drive-backed registry validation, caching, refresh, and Sheet projection.
- Health, academy discovery, and track discovery routes.
- Track-agnostic UI rendering.
- Structural, syntax, API, and connectivity tests.

## Deliberately excluded

Authentication, learner enrollment/progress, assessments, payment links,
payments, entitlements, certificates, Prompt Labs, enterprise features,
administration, course playback, and production analytics.

## Critical paths

| Path | Local status | Google deployment status |
|---|---|---|
| Shell loads | Testable | Not deployed |
| `/api/v1/health` | Testable | Not deployed |
| Registry discovers both tracks | Testable | Drive ID not configured |
| Frontend calls API and renders tracks | Testable | Apps Script URL not configured |
| Sheet initialization | Source/syntax verified | Google Sheet not provisioned |
| Registry projection to Sheets | Source/syntax verified | Google resources not provisioned |

No production or live Google integration claim is made until the Script
Properties, Drive file, Sheet, and Apps Script deployment are created and
tested.
