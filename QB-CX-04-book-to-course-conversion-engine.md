# QB-CX-04 — Prompt OS Book-to-Course Conversion Engine

## Agent instruction
Act as a senior CX practitioner, instructional designer and assessment architect. Use the complete CX Prompt OS as authoritative source. Transform it into learning; do not merely split chapters.

## Preserve
Meaning, prompt IDs, safeguards, confidentiality, evidence standards, fairness, professional judgment and source traceability.

## Initial course catalogue
CX Foundations Practitioner; Voice of Customer & Feedback; Complaint Management & Service Recovery; Customer Journey Mapping; Service Design & Blueprinting; CX Analytics, Reporting & Insight; Frontline Service Excellence; Frontline Coaching & Quality; Retention & Loyalty; Customer Education & Communication; Root Cause & Experience Improvement; CX Strategy & Management; Employee Experience for CX; CX Operations & Service Standards; CX Leadership; CX Governance; 360° Experience Management; CX Transformation; CX Maturity & Capability Development; Enterprise Experience Design.

## For each course
course_id; title; subtitle; level; target_roles; prerequisites; estimated_duration; learning_outcomes; competencies; source_chapters; source_prompt_ids; modules; assessment_model; completion_requirements.

## For each module
Objectives; concept; why it matters; organizational context; customer impact; use case; scenario; source prompts; Prompt Lab; worked example; knowledge check; scenario questions; practical assignment if appropriate; takeaway; next module.

## Prompt Lab record
prompt_id; name; competency; when_to_use; required_inputs; safeguards; prompt_text; learner_exercise; expected_output_characteristics; quality_checklist.

## Assessment item
course_id; module_id; competency_id; difficulty; question_type; question; options; correct_answer; explanation; source_reference.
Keep correct answers in backend-private files.

## Quality audit
Check source coverage, duplicates, difficulty progression, competency coverage, role relevance, safeguards and assessment validity. If essential CX curriculum is absent, label it NEW_CURRICULUM_DEVELOPMENT_REQUIRED; do not silently invent it.

## Output
Drive-ready course packages plus MASTER_COURSE_INDEX.json and COURSE_SOURCE_MAP.json.
