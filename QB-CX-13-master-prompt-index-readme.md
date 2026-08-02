# QB-CX-13 — Master Prompt Index & Developer README

## Recommended order
1. QB-CX-00 — understand system boundaries/architecture.
2. QB-CX-06 — establish course/competency/bundle ontology.
3. QB-CX-04 — convert source book into course packages.
4. QB-CX-05 — store/read course content from Drive.
5. QB-CX-02 — build Apps Script backend/schema.
6. QB-CX-03 — implement forms/workflows as needed.
7. QB-CX-01 — build frontend against stable contracts.
8. QB-CX-07 — assessments/competencies.
9. QB-CX-08 — payment/entitlements.
10. QB-CX-09 — enterprise cohorts.
11. QB-CX-10 — optional Ghana CX capability mapping.
12. QB-CX-11 — security/governance audit throughout.
13. QB-CX-12 — execution control and acceptance sequence.

## Token-sensitive usage
Do not paste all documents into an agent at once.
For each task provide:
- QB-CX-00 once at project initialization.
- The single task-specific document.
- Relevant repository paths/files.
- Exact current objective and acceptance criteria.

## Example
“Read QB-CX-00 and QB-CX-08. Audit the existing payment/access code. Implement only the Payment Link Registry and redirect flow. Do not build gateway verification yet. Preserve existing working functionality. Run tests and report changed files.”

## Source-content workflow
For curriculum conversion, provide QB-CX-04 plus only the relevant source chapters for the course being generated. Generate one course at a time, validate source mapping, then proceed.

## Guardrail
These documents are implementation instructions, not permission to rewrite the whole repository. Audit first; make minimal, reversible, tested changes.
