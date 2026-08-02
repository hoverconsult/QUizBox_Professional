# Universal Google Sheets Data Contract

Contract ID: `quizbox.sheets.v1`  
Status: `PROPOSED_STABLE`

Google Sheets is the initial persistence adapter. These logical records must
remain portable to a relational or document database.

## 1. General conventions

- Row 1 contains immutable canonical field names.
- IDs are server-generated opaque strings.
- Timestamps are ISO-8601 UTC strings.
- Boolean values are literal `TRUE`/`FALSE`.
- JSON columns contain compact valid JSON and are reserved for genuinely
  variable metadata, not foreign-key collections.
- Every mutable record has `created_at`, `updated_at`, and integer `version`.
- Auditable business records use `status`; they are not physically deleted.
- References are validated in the service layer.
- Setup and migrations are idempotent and never reorder or silently rename
  existing columns.

## 2. Content registry tables

| Sheet | Canonical columns |
|---|---|
| Academies | academy_id, slug, name, description, status, image_resource_id, created_at, updated_at, version |
| LearningTracks | track_id, academy_id, slug, name, description, professional_domain, status, schema_version, default_locale, source_version, registry_version, created_at, updated_at, version |
| Courses | course_id, track_id, slug, title, subtitle, level, status, access_type, product_id, content_version, duration_minutes, published_at, created_at, updated_at, version |
| Modules | module_id, course_id, content_version, sequence, title, status, created_at, updated_at, version |
| Lessons | lesson_id, module_id, content_version, sequence, title, resource_id, status, created_at, updated_at, version |
| Competencies | competency_id, track_id, code, name, description, framework_version, status, created_at, updated_at, version |
| CourseCompetencies | course_competency_id, course_id, competency_id, weight, required, created_at, updated_at, version |
| Bundles | bundle_id, track_id, slug, title, status, product_id, created_at, updated_at, version |
| BundleCourses | bundle_course_id, bundle_id, course_id, sequence, required, created_at, updated_at, version |
| ContentResources | resource_id, track_id, course_id, module_id, content_version, resource_kind, visibility, drive_file_id, relative_path, mime_type, sha256, byte_length, published_at, status, created_at, updated_at, version |
| SourceMappings | source_mapping_id, track_id, course_id, module_id, lesson_id, source_file, source_chapter_id, source_prompt_id, mapping_status, created_at, updated_at, version |

## 3. Identity and learning tables

| Sheet | Canonical columns |
|---|---|
| Users | user_id, email_normalized, display_name, account_status, platform_role, created_at, updated_at, version |
| Sessions | session_id, user_id, token_hash, expires_at, revoked_at, created_at, updated_at, version |
| Enrollments | enrollment_id, user_id, course_id, entitlement_id, status, enrolled_at, completed_at, created_at, updated_at, version |
| CourseProgress | course_progress_id, enrollment_id, status, percent, last_lesson_id, completed_at, created_at, updated_at, version |
| LessonProgress | lesson_progress_id, enrollment_id, lesson_id, status, completed_at, created_at, updated_at, version |
| LearnerCompetencies | learner_competency_id, user_id, competency_id, score, evidence_count, formula_version, calculated_at, created_at, updated_at, version |

## 4. Assessment tables

| Sheet | Canonical columns |
|---|---|
| QuestionBank | question_id, track_id, type, public_resource_id, private_resource_id, status, created_at, updated_at, version |
| Assessments | assessment_id, course_id, module_id, type, status, pass_threshold, attempt_limit, grading_version, created_at, updated_at, version |
| AssessmentQuestions | assessment_question_id, assessment_id, question_id, sequence, weight, created_at, updated_at, version |
| AssessmentAttempts | attempt_id, assessment_id, user_id, attempt_kind, status, started_at, submitted_at, score, classification, grading_version, created_at, updated_at, version |
| AssessmentResponses | response_id, attempt_id, question_id, response_json, awarded_score, feedback_code, created_at, updated_at, version |
| PracticalAssignments | assignment_id, course_id, module_id, rubric_resource_id, status, created_at, updated_at, version |
| Submissions | submission_id, assignment_id, user_id, artifact_resource_id, response_text, status, reviewer_id, score, feedback, moderation_status, submitted_at, reviewed_at, created_at, updated_at, version |

## 5. Commercial and enterprise tables

| Sheet | Canonical columns |
|---|---|
| Products | product_id, product_type, target_id, title, status, created_at, updated_at, version |
| PaymentLinks | payment_link_id, product_id, provider, payment_url, display_price_text, currency_label, access_mode, active, valid_from, valid_to, created_by, created_at, updated_at, version |
| PaymentRecords | payment_record_id, user_id, product_id, provider, provider_reference, status, amount_minor, currency, verified_at, created_at, updated_at, version |
| Entitlements | entitlement_id, subject_type, subject_id, product_id, source, status, starts_at, expires_at, granted_by, payment_record_id, created_at, updated_at, version |
| Certificates | certificate_id, user_id, course_id, enrollment_id, serial, status, issued_at, revoked_at, verification_hash, created_at, updated_at, version |
| EnterpriseAccounts | enterprise_id, name, status, seat_limit, created_at, updated_at, version |
| EnterpriseUsers | enterprise_user_id, enterprise_id, user_id, enterprise_role, status, created_at, updated_at, version |
| Cohorts | cohort_id, enterprise_id, name, starts_at, ends_at, status, created_at, updated_at, version |
| CohortAssignments | cohort_assignment_id, cohort_id, target_type, target_id, due_at, created_at, updated_at, version |
| SeatAllocations | seat_allocation_id, enterprise_id, user_id, status, allocated_at, released_at, created_at, updated_at, version |

## 6. Operations tables

| Sheet | Canonical columns |
|---|---|
| AuditLogs | audit_id, request_id, actor_user_id, action, resource_type, resource_id, academy_id, track_id, outcome, metadata_json, occurred_at |
| IdempotencyKeys | idempotency_key_hash, actor_user_id, operation, request_hash, response_json, status, expires_at, created_at |
| SchemaMigrations | migration_id, from_version, to_version, checksum, status, applied_at, applied_by, notes |
| RegistryState | registry_id, registry_version, sha256, status, activated_at, activated_by |

## 7. Required uniqueness and lookup rules

- unique: academy slug, track slug, course `(track_id, slug)`, product ID,
  payment provider reference, certificate serial, session token hash;
- single active enrollment per `(user_id, course_id)`;
- single lesson progress per `(enrollment_id, lesson_id)`;
- lookup indexes/adapters for `track_id + status`, `course_id + status`,
  `user_id + status`, and `subject_id + product_id + status`;
- append-only after finalization: assessment attempts/responses, payment
  verification evidence, certificate issue events, and audit logs.

## 8. Multi-track rule

`LearningTracks` is mandatory. `Courses` references `track_id`; `track_id`
references `academy_id`. No sheet, range, formula, or setup routine may use CX
as an implicit default.

