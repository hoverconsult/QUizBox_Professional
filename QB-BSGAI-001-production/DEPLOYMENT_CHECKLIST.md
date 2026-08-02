# QUIZBOX DEPLOYMENT CHECKLIST — STAGE 12

## A. Google Drive content placement
- [ ] Create or confirm `/quizbox-learning-tracks/QB-BSGAI-001/`.
- [ ] Upload the contents of this package without changing stable IDs.
- [ ] Confirm `TRACK_DISCOVERY_MANIFEST.json` is readable by the existing Apps Script service account/runtime.
- [ ] Keep `/answer_keys/` and `/libraries/answer_keys/` inaccessible to learner-facing content routes.
- [ ] Assign the approved `cover_image` asset reference.

## B. Track discovery
- [ ] Map the existing track-discovery function to `TRACK_DISCOVERY_MANIFEST.json`.
- [ ] Confirm `track_id = QB-BSGAI-001` is unique.
- [ ] Confirm the frontend displays academy, track name, description, roles and available levels.
- [ ] Confirm Foundation, Intermediate and Senior course references resolve.

## C. Course access
- [ ] Foundation courses resolve as `FREE`.
- [ ] Intermediate courses require existing premium entitlement logic.
- [ ] Senior courses require existing premium entitlement logic.
- [ ] Premium content cannot be unlocked by modifying client-side state.
- [ ] `product_id` resolves through the existing Payment Link Registry.
- [ ] No monetary price is read from course content.

## D. Content routing
- [ ] Course manifests load.
- [ ] Module indexes load.
- [ ] Lesson Markdown renders correctly.
- [ ] Prompt Labs load as structured JSON.
- [ ] Scenario library can be referenced without exposing private keys.
- [ ] Senior capstone loads for eligible learners.

## E. Assessment security
- [ ] Learner endpoint returns public questions only.
- [ ] Correct answers and explanations remain server-side.
- [ ] Submission endpoint validates responses server-side.
- [ ] Critical governance failure checks are applied where configured.
- [ ] Competency evidence updates through existing progress persistence.
- [ ] Private answer-key URLs/Drive IDs never appear in browser payloads.

## F. Regression testing
- [ ] Existing QuizBox tracks still load.
- [ ] Existing authentication is unchanged.
- [ ] Existing payment flows are unchanged.
- [ ] Existing learner progress is unchanged.
- [ ] Adding this track does not require a new database schema unless the current generic schema lacks required content fields.

## G. Launch
- [ ] Run staging smoke test.
- [ ] Test one FREE learner journey.
- [ ] Test one PREMIUM entitled learner journey.
- [ ] Test one PREMIUM non-entitled learner journey.
- [ ] Test assessment submission and scoring.
- [ ] Test logout/login persistence.
- [ ] Obtain content owner approval.
- [ ] Promote track status from `STAGING` to the platform's existing live/published status value.
