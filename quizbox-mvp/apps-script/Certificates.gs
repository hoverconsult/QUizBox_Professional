function issueCertificate_(context, payload, requestId) {
  var course = getCourseById_(String(payload.courseId || ''));
  requireActiveEnrollment_(context.user.user_id, course.course_id);
  var progress = buildProgressSummary_(context.user.user_id, course.course_id).courses[0];
  if (!progress || progress.completion_percent < 100) throw createPlatformError_('CERTIFICATE_NOT_ELIGIBLE', 'Complete every lesson before requesting a certificate.', 409);
  var published = listCourseAssessments_(course.course_id);
  if (published.length) {
    var passed = findOne_('AssessmentAttempts', function(row) { return row.user_id === context.user.user_id && row.course_id === course.course_id && row.status === 'PASSED'; });
    if (!passed) throw createPlatformError_('CERTIFICATE_NOT_ELIGIBLE', 'Pass the required assessment first.', 409);
  }
  var existing = findOne_('Certificates', function(row) { return row.user_id === context.user.user_id && row.course_id === course.course_id && row.status === 'ACTIVE'; });
  if (existing) return publicCertificate_(existing);
  var profile = findOne_('Profiles', function(row) { return row.user_id === context.user.user_id; });
  var academy = getPublicAcademies_().filter(function(item) { return item.academy_id === course.academy_id; })[0];
  var track = getPublicTracks_('').filter(function(item) { return item.track_id === course.track_id; })[0];
  var timestamp = nowIso_();
  var record = {
    certificate_id: 'cert_' + Utilities.getUuid(), verification_code: randomToken_().slice(0, 20).toUpperCase(),
    user_id: context.user.user_id, academy_id: course.academy_id, track_id: course.track_id,
    course_id: course.course_id, learner_name: profile.display_name,
    completion_percent: progress.completion_percent, status: 'ACTIVE',
    issued_at: timestamp, revoked_at: '', created_at: timestamp, updated_at: timestamp, version: 1
  };
  appendRecord_('Certificates', record);
  writeAudit_(requestId, context.user.user_id, 'CERTIFICATE_ISSUED', 'CERTIFICATE', record.certificate_id, course, 'SUCCESS', {});
  var result = publicCertificate_(record);
  result.academy_name = academy ? academy.name : '';
  result.track_name = track ? track.name : '';
  result.course_title = course.title;
  return result;
}

function verifyCertificate_(code) {
  var record = findOne_('Certificates', function(row) { return row.verification_code === code && row.status === 'ACTIVE'; });
  return record ? {valid: true, certificate: publicCertificate_(record)} : {valid: false, certificate: null};
}

function publicCertificate_(record) {
  return {
    certificate_id: record.certificate_id, verification_code: record.verification_code,
    learner_name: record.learner_name, academy_id: record.academy_id,
    track_id: record.track_id, course_id: record.course_id,
    completion_percent: Number(record.completion_percent), issue_date: record.issued_at,
    qr_payload: 'quizbox:certificate:' + record.verification_code,
    pdf_download: {implemented: false, status: 'SKELETON'}
  };
}

