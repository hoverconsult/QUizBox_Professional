# Milestone 3 Certificate Engine

Certificates require active enrollment, 100% lesson completion, and a passed
published course assessment when one exists. Issuance is idempotent per
learner/course.

Records contain certificate ID, verification code, learner, academy, track,
course, completion percentage, issue date, QR-ready payload, and status.

Routes:

- `POST /api/v1/certificates/issue`
- `GET /api/v1/certificates/verify/{code}` (public)

PDF download is an explicit skeleton and is not represented as a generated PDF.

