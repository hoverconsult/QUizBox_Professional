# Milestone 3 Assessment and Competency Engine

Supports `SINGLE_ANSWER`, `MULTIPLE_SELECT`, `TRUE_FALSE`, and `SCENARIO`.
Questions are randomized at attempt creation. Attempt limits, pass score, and
immediate/deferred feedback are assessment properties. Correct answers remain
in the `Questions` Sheet and are never returned by learner endpoints.

Routes: `GET /api/v1/assessments`, `POST /api/v1/assessments/start`,
`POST /api/v1/assessments/submit`, and `GET /api/v1/competencies`.

Objective questions are server graded. Scenario responses are stored but not
automatically scored in this MVP. Competency evidence uses a versioned running
mean (`M3-MEAN-V1`) and retains evidence count, course, track, and academy.

