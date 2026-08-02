function enrollUser_(context, payload, requestId) {
  var course = getCourseById_(String(payload.courseId || ''));
  requireCourseAccess_(context.user.user_id, course);
  var existing = findOne_('Enrollments', function(row) {
    return row.user_id === context.user.user_id && row.course_id === course.course_id && row.status === 'ACTIVE';
  });
  if (existing) return {enrollment: publicEnrollment_(existing), created: false};
  var timestamp = nowIso_();
  var record = {
    enrollment_id: 'enr_' + Utilities.getUuid(),
    user_id: context.user.user_id,
    academy_id: course.academy_id,
    track_id: course.track_id,
    course_id: course.course_id,
    status: 'ACTIVE',
    enrolled_at: timestamp,
    unenrolled_at: '',
    created_at: timestamp,
    updated_at: timestamp,
    version: 1
  };
  appendRecord_('Enrollments', record);
  writeAudit_(requestId, context.user.user_id, 'COURSE_ENROLLED', 'COURSE', course.course_id, course, 'SUCCESS', {});
  return {enrollment: publicEnrollment_(record), created: true};
}

function unenrollUser_(context, payload, requestId) {
  var courseId = String(payload.courseId || '');
  var enrollment = findOne_('Enrollments', function(row) {
    return row.user_id === context.user.user_id && row.course_id === courseId && row.status === 'ACTIVE';
  });
  if (!enrollment) throw createPlatformError_('RESOURCE_NOT_FOUND', 'Active enrollment was not found.', 404);
  var updated = updateRecord_('Enrollments', 'enrollment_id', enrollment.enrollment_id, {
    status: 'UNENROLLED',
    unenrolled_at: nowIso_(),
    updated_at: nowIso_(),
    version: Number(enrollment.version || 1) + 1
  });
  writeAudit_(requestId, context.user.user_id, 'COURSE_UNENROLLED', 'COURSE', courseId, updated, 'SUCCESS', {});
  return {enrollment: publicEnrollment_(updated)};
}

function getUserEnrollments_(userId) {
  return findRecords_('Enrollments', function(row) { return row.user_id === userId; }).map(publicEnrollment_);
}

function requireActiveEnrollment_(userId, courseId) {
  var enrollment = findOne_('Enrollments', function(row) {
    return row.user_id === userId && row.course_id === courseId && row.status === 'ACTIVE';
  });
  if (!enrollment) throw createPlatformError_('FORBIDDEN', 'Active enrollment is required.', 403);
  return enrollment;
}

function publicEnrollment_(record) {
  return {
    enrollment_id: record.enrollment_id,
    academy_id: record.academy_id,
    track_id: record.track_id,
    course_id: record.course_id,
    status: record.status,
    enrolled_at: record.enrolled_at,
    unenrolled_at: record.unenrolled_at || null
  };
}
