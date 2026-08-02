# QB-CX-03 — Forms & Data Collection Prompt Bank

Use these as focused Codex/Claude tasks. Prefer native web forms posting to Apps Script; use Google Forms only where explicitly required.

## Universal form generator prompt
Build the [FORM_NAME] workflow for QuizBox. Define: use case, fields, required/optional rules, client validation, server validation, auth requirement, authorization, target table, generated IDs, timestamps, audit event, API request/response, frontend component, error states and tests. Never trust identity/role/payment/score from browser.

## PB-01 Registration
Create registration: first_name, last_name, email, phone optional, country, professional_role, organization optional, industry optional, terms consent, privacy consent, optional marketing consent. Generate user_id and created_at server-side.

## PB-02 Learner Profile
Create editable profile: job_title, organization, industry, years_experience, CX responsibility, learning_goals, preferred_learning_area.

## PB-03 Course Enrollment
Create enrollment workflow using authenticated user_id and server-validated course_id/entitlement. Store enrollment_id, access_type, entitlement_id, status, enrolled_at.

## PB-04 Enterprise Account
Capture organization_name, industry, contact_person, email, phone, estimated_users, selected_bundle, notes. Generate enterprise_id and status.

## PB-05 Enterprise User Import
Support validated CSV/batch onboarding for enterprise users. Detect duplicates; report row-level errors; never silently overwrite users.

## PB-06 Learning Needs Assessment
Capture self-assessment for Listen, Classify, Recover, Map, Analyze, Coach, Retain, Improve plus VOC, complaints, journey design, service design, analytics, EX, leadership, strategy and governance.

## PB-07 Pre-Course Assessment
Create secure attempt and responses. Grade server-side. Store competency mapping and timestamp.

## PB-08 Lesson Knowledge Check
Create formative check; store attempt and feedback; configurable whether it affects completion.

## PB-09 Module Assessment
Build server-graded MCQ/multiple-answer/true-false assessment with attempt limits and pass rules.

## PB-10 Scenario Assessment
Present scenario and structured response questions; support rubric/manual or rule-based grading.

## PB-11 Practical Assignment
Store submission_id, course/module/assignment IDs, response text, optional approved Drive file reference, review status, score, reviewer feedback.

## PB-12 Course Feedback
Capture relevance, usability, difficulty, practical value, confidence improvement, recommendation score and comments.

## PB-13 Post-Course Assessment
Reassess mapped competencies and calculate pre/post change without overwriting historical attempts.

## PB-14 Payment Confirmation
Store payment_record_id, authenticated user, product, provider, transaction reference, payment URL used, status and verification status. Never create entitlement from self-declared payment.

## PB-15 Manual Entitlement
Admin-only workflow for enterprise purchase, voucher, promotion or manually verified purchase. Require reason and audit log.

## PB-16 Support Request
Capture category, subject, description, course optional, priority, status and timestamps.

## PB-17 Course Interest
Capture interest in upcoming courses/bundles without granting access.

## PB-18 Admin Course Creation
Admin-only form for course metadata; validate unique course_id/slug and allowed access types.

## PB-19 Payment-Link Management
Admin-only form: product, provider, URL, display price text, currency label, access mode, active status. Validate trusted domains and retain change history.

## PB-20 Certificate Generation
Server-triggered eligibility check; do not let learner self-certify. Generate only after completion rules pass.
