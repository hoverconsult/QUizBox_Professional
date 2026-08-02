# Milestone 3 Basic Administration

Admin access is server-authorized using `platform_role=ADMIN`. Bootstrap admin
emails are configured through the `QB_ADMIN_EMAILS` Script Property before
registration.

The admin page summarizes academies, tracks, courses, learners, enrollments,
assessments, and certificates. It can create/publish assessments. APIs also
support publish/unpublish overlays and audited entitlement grants.

Routes:

- `GET /api/v1/admin/summary`
- `POST /api/v1/admin/assessments`
- `POST /api/v1/admin/publish`
- `POST /api/v1/admin/entitlements`

