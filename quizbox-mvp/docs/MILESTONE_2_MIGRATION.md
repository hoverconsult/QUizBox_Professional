# Milestone 2 Migration Notes

`runInitialSetup()` is additive and idempotent. It preserves the Sprint 1
tables and adds:

- `Users`
- `Profiles`
- `Sessions`
- `Enrollments`
- `Progress`
- `AuditLog`

The migration record is `QB-M2-IDENTITY-LEARNING-001`.

## Data rules

- Existing rows are not deleted or reordered.
- Header mismatches fail with `SCHEMA_CONFLICT`; they are not silently changed.
- Passwords are salted and iteratively hashed with a Script Property pepper.
- Only session-token hashes are stored.
- Enrollment history is retained by changing status to `UNENROLLED`.
- Progress uses one record per user/course/lesson and preserves completed state.

## Content configuration migration

Content remains in Drive. The new Script Properties map registry identifiers to
Drive resources without putting Drive IDs in source code. Only courses with a
configured folder and valid module/lesson files report content availability.

## Rollback

Redeploy the Sprint 1 Apps Script deployment and frontend artifact. Do not
delete the new Sheet tabs; retaining them makes rollback recoverable. New
identity data should not be collected until the Milestone 2 deployment is
approved.

