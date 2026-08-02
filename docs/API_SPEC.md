# QuizBox API v1 Contract

Base path: `/api/v1`

Every response uses:

```json
{"ok":true,"data":{},"error":null,"requestId":"req_opaque"}
```

Errors set `ok=false`, `data=null`, and use
`error: {"code":"STABLE_CODE","message":"Learner-safe text","details":null}`.
HTTP-like status is included by the Apps Script adapter where its deployment
mode cannot set a true status code. Clients must inspect both transport and
envelope.

## Public

| Method | Path | Result |
|---|---|---|
| GET | `/academies` | Published academy summaries |
| GET | `/academies/{academyId}` | Published academy |
| GET | `/courses?academyId=&cursor=&limit=` | Published course summaries |
| GET | `/courses/{courseId}` | Published course and module outline |
| GET | `/bundles?academyId=` | Active bundle summaries |
| GET | `/payment-links/resolve?productId=` | Active allowlisted checkout metadata |
| GET | `/certificates/{serial}/verify` | Minimal public verification result |

## Session and learner

| Method | Path | Authorization / behavior |
|---|---|---|
| POST | `/auth/register` | Create pending/active learner under configured policy |
| POST | `/auth/login` | Issue opaque session; store only token hash |
| POST | `/auth/logout` | Revoke current session |
| GET | `/me` | Authenticated user |
| GET | `/me/enrollments` | Owner only |
| POST | `/courses/{courseId}/enrollments` | Server validates free access or entitlement |
| GET | `/courses/{courseId}/lessons/{lessonId}` | Enrollment plus entitlement; sanitized content |
| PUT | `/courses/{courseId}/lessons/{lessonId}/progress` | Owner; idempotency key required |
| POST | `/assessments/{assessmentId}/attempts` | Owner; attempt policy enforced |
| GET | `/attempts/{attemptId}` | Owner; safe questions only |
| POST | `/attempts/{attemptId}/submit` | Owner; immutable, locked, server graded |
| GET | `/me/competencies` | Owner; formula/evidence metadata included |
| GET | `/me/certificates` | Owner |

## Admin and enterprise

Admin writes use role checks, validation, audit logging, and idempotency keys.
Resources include catalogue publishing, payment-link history, manual payment
confirmation, entitlements, certificate issuance/revocation, enterprise
accounts, seats, cohorts, and aggregate reporting. Enterprise administrators
are scoped to their own `enterprise_id` and cannot read individual assessment
responses unless a separately documented lawful policy permits it.

## Mutation rules

- Client-provided `role`, `score`, `verifiedPayment`, `entitled`, and
  `completed` fields are rejected or ignored.
- Assessment submission and entitlement grants use `LockService`.
- Mutations accept `Idempotency-Key`; replays return the original result.
- Inputs have explicit length/type/enum limits.
- Pagination defaults to 20 and is capped at 100.
- URLs returned for checkout must match configured HTTPS provider hosts.

