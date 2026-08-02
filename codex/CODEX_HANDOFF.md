# Codex Handoff
Integrate this CX learning track into the existing QuizBox platform. Do not rebuild the platform.

1. Audit the current QuizBox repository and content contracts.
2. Read `track/TRACK_IDENTITY.json`, `COURSE_CATALOGUE.json`, `LEARNING_PATH.json`, and `shared/CONTENT_CONTRACT.md`.
3. Preserve `/source` as canonical source truth.
4. Adapt package metadata minimally to the existing QuizBox contract.
5. Publish generated course content to the configured Google Drive content root.
6. Register/discover track `QB-CX`.
7. Foundation is FREE. Intermediate/Senior use existing Payment Link Registry via `product_id`.
8. Never hard-code book content or prices in Apps Script/frontend.
9. Grade assessments server-side; never expose private answer keys.
10. Complete exact prompt-to-lesson source binding from canonical Markdown before marking premium content published.

Acceptance: CX appears in catalogue; Foundation enrolls free; premium courses route through existing access/payment system; Drive lessons load through Apps Script; source files remain unchanged.
