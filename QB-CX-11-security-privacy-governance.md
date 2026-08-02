# QB-CX-11 — Security, Privacy, Governance & Independence Guardrails

## System separation
Ghana CX: measurement/research/index.
QuizBox: learning/capability.
Dataformatic: source content/IP where licensed.
Document ownership/licensing and public disclosures.

## Security minimum
Server-side auth/authz; RBAC; input validation; output sanitization; secret storage in Script Properties; audit logs; least privilege; trusted payment-domain allowlist; no answer keys/client secrets in frontend; concurrency locks for critical writes; backup/export plan.

## Data minimization
Do not collect data merely because it may be useful later. Prompt Labs must warn learners not to paste identifiable customer records, payment details, complaint records or confidential organizational data into unapproved AI systems.

## Independence
QuizBox purchase/completion cannot affect Ghana CX ranking. Commercial staff cannot modify index scoring. Disclose sister-company relationship where relevant.

## Operational controls
Define admin roles, content publisher role, assessment reviewer role, enterprise admin role and support role. Log privileged actions.

## Agent task
Threat-model authentication, payment, assessment cheating, Drive exposure, Sheets access, admin privilege, enterprise data leakage and XSS/content rendering. Produce SECURITY.md and remediation priorities.
