# Portable Data Model

All tables include `created_at` and `updated_at` ISO-8601 UTC timestamps unless
noted. IDs are server-generated opaque strings. Foreign keys are logical in
Sheets and must be validated by the service layer.

| Table | Required fields |
|---|---|
| Users | user_id, email_normalized, display_name, status, role |
| Sessions | session_id, user_id, token_hash, expires_at, revoked_at |
| Academies | academy_id, slug, name, description, status, image_ref |
| Courses | course_id, academy_id, slug, title, level, status, access_type, product_id, content_version |
| Modules | module_id, course_id, sequence, title, status |
| Lessons | lesson_id, module_id, sequence, title, drive_path, status, content_version |
| Bundles | bundle_id, academy_id, slug, title, status, product_id |
| BundleCourses | bundle_course_id, bundle_id, course_id, sequence |
| Enrollments | enrollment_id, user_id, course_id, status, enrolled_at, completed_at |
| CourseProgress | course_progress_id, enrollment_id, percent, status, last_lesson_id |
| LessonProgress | lesson_progress_id, enrollment_id, lesson_id, status, completed_at |
| Competencies | competency_id, academy_id, code, name, framework_version |
| CourseCompetencies | course_competency_id, course_id, competency_id, weight |
| LearnerCompetencies | learner_competency_id, user_id, competency_id, score, evidence_count, formula_version |
| QuestionBank | question_id, academy_id, type, public_payload_ref, private_key_ref, status |
| Assessments | assessment_id, course_id, type, pass_threshold, attempt_limit, grading_version |
| AssessmentQuestions | assessment_question_id, assessment_id, question_id, sequence, weight |
| AssessmentAttempts | attempt_id, assessment_id, user_id, kind, status, started_at, submitted_at, score |
| AssessmentResponses | response_id, attempt_id, question_id, response_json, awarded_score |
| PracticalAssignments | assignment_id, course_id, rubric_json, status |
| Submissions | submission_id, assignment_id, user_id, artifact_ref, status, reviewer_id, score |
| PaymentLinks | payment_link_id, product_id, product_type, provider, payment_url, display_price_text, currency_label, active, access_mode |
| PaymentRecords | payment_record_id, user_id, product_id, provider, provider_reference, status, amount_minor, currency |
| Entitlements | entitlement_id, subject_type, subject_id, product_id, source, status, starts_at, expires_at, granted_by, payment_record_id |
| Certificates | certificate_id, user_id, course_id, serial, status, issued_at, verification_hash |
| EnterpriseAccounts | enterprise_id, name, status, seat_limit, admin_user_id |
| EnterpriseUsers | enterprise_user_id, enterprise_id, user_id, role, status |
| AuditLogs | audit_id, request_id, actor_user_id, action, resource_type, resource_id, outcome, metadata_json, occurred_at |

## Invariants

- Emails are unique by `email_normalized`.
- One active enrollment exists per user/course pair.
- Attempt records are append-only after submission.
- Entitlements are derived server-side and checked at content access time.
- Payment provider references are unique.
- Published content versions are immutable.
- Audit records are append-only and must not contain secrets or answer keys.
- Ghana CX survey responses, scores, ranks, and index values are deliberately
  absent.

## Migration strategy

`SchemaVersion` contains a single current version. Each migration has an
immutable ID, ordered version, checksum, applied timestamp, and result.
`runInitialSetup()` creates missing sheets/headers without deleting data.
Subsequent migrations are additive by default; destructive changes require a
backup, explicit operator confirmation, and a rollback procedure.

