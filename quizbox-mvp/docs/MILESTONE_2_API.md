# Milestone 2 API

All responses retain the Universal Platform Contracts v1 envelope.

## Public GET

| Route | Result |
|---|---|
| `/api/v1/health` | Service, registry, datastore, and Drive readiness |
| `/api/v1/academies` | Registry academies |
| `/api/v1/tracks?academyId=` | Registry tracks |
| `/api/v1/courses?trackId=` | Registry-backed course summaries |
| `/api/v1/course/{courseId}` | Course, modules, and lesson index |

## Identity

| Method | Route | Body/query |
|---|---|---|
| POST | `/api/v1/auth/register` | email, password, displayName |
| POST | `/api/v1/auth/login` | email, password |
| POST | `/api/v1/auth/logout` | sessionToken |
| GET | `/api/v1/me` | sessionToken |
| POST | `/api/v1/auth/reset` | email |

The reset endpoint is intentionally a non-enumerating skeleton:
`{accepted:true, deliveryImplemented:false}`. Email delivery is excluded.

## Learning

| Method | Route | Authorization |
|---|---|---|
| GET | `/api/v1/lesson/{lessonId}?courseId=` | Active session |
| POST | `/api/v1/enroll` | Active session; body courseId and optional `action:UNENROLL` |
| POST | `/api/v1/progress/update` | Active session and active enrollment |
| GET | `/api/v1/progress` | Active session |
| GET | `/api/v1/dashboard` | Active session |

Only `FREE` courses enroll in Milestone 2. Premium requests return
`ENTITLEMENT_REQUIRED`; no placeholder entitlement is fabricated.

## Session transport limitation

Apps Script web-app events do not provide a portable, reliable Authorization
header interface for this GitHub Pages architecture. The current adapter accepts
`sessionToken` in POST JSON bodies and GET query parameters. Tokens are random,
only hashes are stored, sessions expire, and near-expiry sessions rotate.

Before production handling of sensitive learner data, validate whether the
chosen Apps Script deployment can use a safer same-origin/proxy or cookie
transport. Query tokens can appear in intermediary logs and are a known MVP
risk.

