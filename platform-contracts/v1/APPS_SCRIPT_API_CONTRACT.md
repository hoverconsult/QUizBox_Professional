# Universal Apps Script API Contract

Contract ID: `quizbox.api.v1`  
Base logical path: `/api/v1`  
Status: `PROPOSED_STABLE`

This contract describes behavior, not a deployed endpoint. Apps Script may
encode an HTTP-like status in the JSON envelope where its web-app transport
cannot emit the desired status directly.

## 1. Envelope

Success:

```json
{
  "ok": true,
  "data": {},
  "error": null,
  "requestId": "req_opaque",
  "meta": {"apiVersion": "v1"}
}
```

Failure:

```json
{
  "ok": false,
  "data": null,
  "error": {
    "code": "STABLE_ERROR_CODE",
    "message": "Learner-safe message",
    "details": null
  },
  "requestId": "req_opaque",
  "meta": {"apiVersion": "v1", "status": 403}
}
```

## 2. Transport rules

- JSON request/response; UTF-8.
- Every request receives a server-generated request ID.
- Mutations require `Idempotency-Key`.
- Authentication uses an opaque bearer/session token; only its hash is stored.
- Cursor pagination defaults to 20 and is capped at 100.
- Dates are ISO-8601 UTC.
- Client values for role, score, payment verification, completion, entitlement,
  and tenant/enterprise scope are never authoritative.

## 3. Public discovery

| Method | Route | Contract |
|---|---|---|
| GET | `/academies` | Published academy summaries |
| GET | `/academies/{academyId}` | Academy and its published tracks |
| GET | `/tracks?academyId=` | Published tracks; never assumes CX |
| GET | `/tracks/{trackId}` | Track manifest and resource summaries |
| GET | `/courses?trackId=&level=&cursor=&limit=` | Published course summaries |
| GET | `/courses/{courseId}` | Course detail and safe module outline |
| GET | `/bundles?trackId=` | Active bundles for a track |
| GET | `/certificates/{serial}/verify` | Minimal public verification |

## 4. Authentication and learner

| Method | Route | Authorization and behavior |
|---|---|---|
| POST | `/auth/register` | Creates learner under configured identity policy |
| POST | `/auth/login` | Issues opaque session |
| POST | `/auth/logout` | Revokes current session |
| GET | `/me` | Current authenticated user |
| GET | `/me/enrollments?trackId=` | Owner-only, optionally track-filtered |
| POST | `/courses/{courseId}/enrollments` | Validates course, access, and entitlement server-side |
| GET | `/courses/{courseId}/modules` | Enrollment/access-aware module index |
| GET | `/courses/{courseId}/lessons/{lessonId}` | Returns sanitized, authorized lesson |
| PUT | `/courses/{courseId}/lessons/{lessonId}/progress` | Owner-only idempotent progress update |
| GET | `/me/competencies?trackId=` | Owner-only competency evidence |
| GET | `/me/certificates?trackId=` | Owner-only certificates |

## 5. Assessments

| Method | Route | Behavior |
|---|---|---|
| POST | `/assessments/{assessmentId}/attempts` | Creates policy-compliant attempt |
| GET | `/attempts/{attemptId}` | Returns safe public questions only |
| POST | `/attempts/{attemptId}/submit` | Locks, validates, grades server-side, and finalizes once |
| POST | `/assignments/{assignmentId}/submissions` | Stores approved artifact reference/text |
| GET | `/submissions/{submissionId}` | Owner or authorized reviewer |
| POST | `/admin/submissions/{submissionId}/review` | Reviewer role; rubric version required |

Private key file IDs, paths, answers, grading notes, and unpublished questions
must never appear in public/learner responses.

## 6. Payments and entitlements

| Method | Route | Behavior |
|---|---|---|
| GET | `/payment-links/resolve?productId=` | Returns active provider and allowlisted HTTPS URL |
| POST | `/checkout-events` | Logs checkout start; grants no access |
| POST | `/payments/provider-callback` | Provider-specific verified callback |
| GET | `/me/entitlements` | Owner-only active/history view |
| POST | `/admin/entitlements` | Authorized manual/enterprise/voucher grant |
| POST | `/admin/entitlements/{id}/revoke` | Authorized audited revoke |

The product registry is platform-wide. `product_id` is opaque and may reference
any track's course or bundle.

## 7. Admin and enterprise

Admin resources include academies, tracks, courses, content versions, bundles,
competencies, question banks, assessment publication, users, enrollments,
payment links, entitlements, certificates, enterprise accounts, cohorts, and
audit logs. Every operation requires:

- server-resolved role;
- explicit resource and academy/track scope;
- validation and optimistic version;
- audit event;
- idempotency for writes.

No admin route defaults to `QB-CX`.

## 8. Stable error codes

`VALIDATION_ERROR`, `AUTH_REQUIRED`, `SESSION_EXPIRED`, `FORBIDDEN`,
`RESOURCE_NOT_FOUND`, `TRACK_NOT_PUBLISHED`, `COURSE_NOT_PUBLISHED`,
`ENTITLEMENT_REQUIRED`, `ATTEMPT_LIMIT_REACHED`, `ATTEMPT_FINALIZED`,
`CONFLICT`, `IDEMPOTENCY_CONFLICT`, `PAYMENT_LINK_UNAVAILABLE`,
`PROVIDER_VERIFICATION_FAILED`, `CONTENT_INTEGRITY_ERROR`,
`RATE_LIMITED`, `INTERNAL_ERROR`.

## 9. Security and concurrency

- All protected reads re-check enrollment/entitlement.
- `LockService` protects assessment finalization, payment confirmation,
  entitlement mutation, certificate issuance, and seat allocation.
- Public catalogue metadata may be cached by registry version.
- Protected responses use private/no-store caching.
- Content is resolved from the Drive registry, not client-provided Drive IDs.
- All rendered Markdown/HTML is allowlist-sanitized.

