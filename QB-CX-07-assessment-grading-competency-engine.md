# QB-CX-07 — Assessment, Grading & Competency Engine

## Supported assessment types
Single-answer MCQ; multiple-answer MCQ; true/false; scenario; reflective; practical assignment.

## Default classification
<70 Not Yet Competent; 70–79 Pass; 80–89 Proficient; 90–100 Distinction. Make configurable per course.

## Rules
- Grade objective questions server-side.
- Never send answer keys to client.
- Store every attempt; do not overwrite history.
- Map questions/artifacts to competencies.
- Intermediate/senior completion may require practical evidence, not MCQs alone.
- Support attempt limits, pass thresholds and retakes.
- Compute learner competency from weighted evidence; document formula and version it.
- Do not fabricate precision where evidence is sparse.

## Pre/post measurement
Store baseline and post-course attempts separately. Report change by competency.

## Practical grading
Support rubric criteria, weights, reviewer, score, feedback and moderation status.

## Agent task
Implement assessment lifecycle: create attempt → deliver safe questions → submit → grade → store → update progress/competency → return learner-safe feedback. Add tests for tampering, duplicate submissions and concurrency.
