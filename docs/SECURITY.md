# Security and Independence Baseline

## Highest-priority threats

| Threat | Required control |
|---|---|
| Forged role/session | Opaque tokens, server-side hash lookup, expiry, revocation, RBAC |
| Premium content bypass | Check active enrollment and entitlement on every protected read |
| Answer-key leakage | Separate Drive/private paths; response allowlists; leakage tests |
| Score tampering | Grade server-side; ignore browser scores; immutable attempts |
| Duplicate/concurrent writes | Idempotency records plus `LockService` |
| Checkout spoofing | HTTPS host allowlist; redirect never grants access |
| False payment callback | Provider signature/reference verification server-side |
| Drive path injection | Resolve only allowlisted roots and stored manifest paths |
| Stored/reflected XSS | Sanitize Markdown/HTML; restrictive CSP; encode output |
| Enterprise data leakage | Tenant-scoped queries and authorization tests |
| Admin misuse | Least-privilege roles and append-only privileged audit events |
| Ghana CX influence | Separate systems, governance, data stores, and no scoring endpoint |

## Privacy

Collect the minimum account and learning data required. Prompt Labs must warn
users not to paste identifiable customer records, payment details, complaints,
or confidential organizational information into unapproved AI systems.
Document retention periods, deletion/export procedures, backup access, incident
response, and Ghana Data Protection Act review before production.

## Content and headers

The PWA should use a restrictive Content Security Policy, no inline secrets,
`Referrer-Policy`, `X-Content-Type-Options`, and safe framing policy. Sanitized
lesson HTML must not permit scripts, event handlers, unsafe URLs, or arbitrary
iframes.

## Independence statement

QuizBox is a learning and capability platform. Ghana CX is an independent
measurement, research, benchmarking, and index system. QuizBox purchases,
participation, completion, certification, consulting, or enterprise engagement
must never alter Ghana CX survey results, scoring, ranking, or institutional
feedback.

