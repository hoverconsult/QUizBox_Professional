# Milestone 3 Prompt Lab

Authenticated, enrolled learners can submit text exercises with course/module
and Prompt Lab references. Attempts are append-only history records. Input is
length validated and audited.

Routes:

- `POST /api/v1/prompt-labs/submit`
- `GET /api/v1/prompt-labs/history?courseId=`

No AI evaluation, scoring, or claims of prompt quality are implemented.

