# QuizBox Solutions Architecture

## Context

```mermaid
flowchart LR
  U[Learner / Enterprise / Admin] --> PWA[GitHub Pages PWA]
  PWA -->|HTTPS /api/v1; JSON envelope| GAS[Apps Script API]
  GAS --> AUTH[Session and RBAC]
  GAS --> SHEETS[(Google Sheets records)]
  GAS --> DRIVE[(Allowlisted Drive content)]
  GAS --> PROPS[Script Properties secrets/config]
  GAS --> CACHE[CacheService]
  GAS --> LOCK[LockService]
  PAY[Paystack / Selar / Manual Invoice] -->|verified callback or admin review| GAS
  CX[Ghana CX measurement system]:::separate
  GAS -. no scoring or ranking write path .-x CX
  classDef separate fill:#fff3cd,stroke:#8a6d3b
```

## Trust boundaries

- The browser is untrusted. It may request actions but cannot assert roles,
  scores, payments, completion, or entitlement.
- Apps Script is the policy-enforcement boundary. Protected operations require
  a server-resolved session and resource authorization.
- Sheets stores structured operational records. Drive stores immutable,
  versioned course assets beneath allowlisted roots.
- Script Properties stores deployment-specific identifiers and secrets.
- Payment redirects do not grant access. Only a verified callback or explicit
  authorized manual action may create an entitlement.
- Private assessment keys are read only inside server-side grading functions.

## Portability

The `/api/v1` contract uses opaque string IDs, ISO-8601 UTC timestamps, explicit
resource records, cursor pagination, and a stable response envelope. Frontend
code must depend on that contract, not Sheets ranges, Drive IDs, or Apps Script
internals. This permits a later Firebase, Supabase, or dedicated-service adapter.

## Modules

Frontend modules: application shell, router, design tokens, API client, session
store, catalogue, course player, assessment UI, learner workspace, admin shell,
enterprise workspace, and service worker.

Backend modules: `Config`, `Router`, `Auth`, `Users`, `Catalog`, `Courses`,
`Content`, `Enrollments`, `Progress`, `Assessments`, `Payments`,
`PaymentLinks`, `Entitlements`, `Certificates`, `Enterprise`, `Audit`, `Utils`,
and `Setup`.

## Performance baseline

- Mobile-first HTML/CSS; progressive enhancement and minimal animation.
- Public catalogue responses support cache validators and short server caching.
- Lesson payloads are requested per lesson, not as whole-course downloads.
- Images require dimensions, responsive variants, lazy loading, and modern
  formats where available.
- The service worker may cache versioned public shell/catalogue assets only.
  Protected learner content and API mutations must not be placed in a shared
  cache.

