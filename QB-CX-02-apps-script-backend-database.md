# QB-CX-02 — Apps Script Backend & Database Architecture

## Agent instruction
Build a modular Google Apps Script MVP backend for QuizBox Solutions. Use Google Sheets for structured records and Drive for course assets.

## Required logical tables
Users, Sessions, Academies, Courses, Modules, Lessons, Bundles, BundleCourses, Enrollments, CourseProgress, LessonProgress, Competencies, CourseCompetencies, LearnerCompetencies, QuestionBank, Assessments, AssessmentQuestions, AssessmentAttempts, AssessmentResponses, PracticalAssignments, Submissions, PaymentLinks, PaymentRecords, Entitlements, Certificates, EnterpriseAccounts, EnterpriseUsers, AuditLogs.

## Required files
Config.gs; Router.gs; Auth.gs; Users.gs; Catalog.gs; Courses.gs; Content.gs; Enrollments.gs; Progress.gs; Assessments.gs; Payments.gs; PaymentLinks.gs; Entitlements.gs; Certificates.gs; Enterprise.gs; Audit.gs; Utils.gs; Setup.gs; appsscript.json.

## API principles
- Version endpoints: /api/v1/...
- Standard JSON envelope: {ok,data,error,requestId}.
- Validate/sanitize all inputs.
- Authenticate protected requests.
- Authorize server-side by role/resource ownership.
- Generate IDs server-side.
- Audit privileged/write actions.
- Use LockService for concurrency-sensitive writes.
- Cache public catalogue/content metadata where safe.
- Never expose answer keys.
- Never accept browser-provided score, role, entitlement or verified payment as truth.

## Setup
Create runInitialSetup() that creates missing tabs/headers safely and is idempotent.

## Deliverables
DATABASE_SCHEMA.md; API_SPEC.md; setup guide; test functions; sample seed data; migration/version strategy.
