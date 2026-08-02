# QB-CX-12 — Implementation Roadmap & Codex/Claude Execution Sequence

## Phase 0 — Audit
Inspect repo. Output stack, reusable components, risks and proposed changes. No rebuild yet.

## Phase 1 — Ontology
Implement course/competency/role/bundle IDs and seed data. Acceptance: stable machine-readable taxonomy.

## Phase 2 — Backend foundation
Sheets schema, Setup.gs, router, auth, audit. Acceptance: idempotent setup and tested CRUD.

## Phase 3 — Catalogue frontend
Public pages and API-driven courses/bundles. Acceptance: no hard-coded catalogue dependency.

## Phase 4 — Content
Drive manifests and authorized content loader. Acceptance: published lessons render; private keys inaccessible.

## Phase 5 — Learner
Registration/profile/enrollment/dashboard/progress. Acceptance: free course end-to-end.

## Phase 6 — Assessment
Safe question delivery and server grading. Acceptance: tampering tests pass.

## Phase 7 — Payments/access
Payment-link registry, redirects, manual/verified entitlement architecture. Acceptance: Buy never grants access by itself.

## Phase 8 — Enterprise
Accounts, seats, cohorts, assignments, aggregate dashboard.

## Phase 9 — Certificates
Eligibility validation, unique certificate IDs, verification page.

## Phase 10 — Hardening
Security, performance, caching, backups, monitoring, documentation.

## Per-phase agent protocol
Before: state files to inspect/change.
During: minimal scoped changes.
After: run tests; list changed/new files; summarize behavior; record risks/TODOs; commit logically.
Do not proceed past critical failures.
