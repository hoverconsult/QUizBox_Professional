# QB-CX-00 — Master System Architecture & Development Brief

## Purpose
Build QuizBox Solutions as a reusable, multi-academy professional capability platform. The first academy is Customer Experience (CX). Source curriculum is licensed from Dataformatic's CX Prompt OS. Ghana CX remains a separate measurement/research/index system.

## Non-negotiable business boundaries
- Ghana CX: surveys, independent index, rankings, benchmarking, research, institutional feedback.
- QuizBox Solutions: learning, courses, assessments, competency development, enterprise cohorts.
- Dataformatic: source Prompt OS/content IP where applicable.
- QuizBox participation, payment, completion, or consulting must never influence Ghana CX scoring/ranking.
- Do not build Ghana CX survey/ranking logic into QuizBox.

## Target architecture
Frontend/PWA (GitHub Pages initially) → Apps Script API → Google Sheets structured data + Google Drive course content.
Keep API contracts portable for later migration to Firebase/Supabase/dedicated backend.

## Core domains
Users; Academies; Courses; Modules; Lessons; Bundles; Enrollments; Progress; Competencies; Assessments; Submissions; PaymentLinks; Payments; Entitlements; Certificates; EnterpriseAccounts; AuditLogs.

## Build rules
1. Audit repository before changing code.
2. Reuse stable components; do not rebuild unnecessarily.
3. Data-drive courses, bundles, prices/links, status, images and access.
4. No secrets or answer keys in frontend.
5. Server-side authorization and entitlement checks.
6. Mobile-first; optimize for low/mid-range Android and constrained bandwidth.
7. Modular code; no monolithic frontend or Apps Script file.
8. Test each phase before proceeding.

## Execution phases
1. Audit and architecture.
2. Course ontology/data contracts.
3. Frontend shell/catalogue.
4. Apps Script schema/API.
5. Authentication/accounts.
6. Drive content loader.
7. Course player/progress.
8. Assessment engine.
9. Payment-link router.
10. Entitlements/vouchers.
11. Certificates.
12. Admin.
13. Enterprise cohorts.
14. Analytics/security hardening.

## Definition of done
Produce: architecture diagram, data model, API contract, environment/config guide, deployment guide, tests, changelog, unresolved-risk log. Do not claim completion with broken critical paths.
