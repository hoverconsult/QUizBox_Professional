function adminCreateAssessment_(context, payload, requestId) {
  requireAdmin_(context);
  getCourseById_(String(payload.courseId || ''));
  var timestamp = nowIso_();
  var assessmentId = payload.assessmentId || ('asm_' + Utilities.getUuid());
  var questions = payload.questions || [];
  if (!questions.length) throw createPlatformError_('VALIDATION_ERROR', 'At least one question is required.', 400);
  appendRecord_('Assessments', {
    assessment_id: assessmentId, course_id: payload.courseId, module_id: payload.moduleId || '',
    title: String(payload.title || 'Course assessment'), question_count: Number(payload.questionCount || questions.length),
    passing_score: Number(payload.passingScore || 70), maximum_attempts: Number(payload.maximumAttempts || 3),
    feedback_mode: payload.feedbackMode === 'DEFERRED' ? 'DEFERRED' : 'IMMEDIATE',
    status: 'DRAFT', created_at: timestamp, updated_at: timestamp, version: 1
  });
  questions.forEach(function(question) {
    appendRecord_('Questions', {
      question_id: question.questionId || ('que_' + Utilities.getUuid()), assessment_id: assessmentId,
      question_type: question.type, question_text: question.question,
      options_json: JSON.stringify(question.options || []), correct_answer_json: JSON.stringify(question.correctAnswer),
      competency_id: question.competencyId || '', status: 'DRAFT',
      created_at: timestamp, updated_at: timestamp, version: 1
    });
  });
  writeAudit_(requestId, context.user.user_id, 'ASSESSMENT_CREATED', 'ASSESSMENT', assessmentId, null, 'SUCCESS', {});
  return {assessment_id: assessmentId, status: 'DRAFT'};
}

function adminPublish_(context, payload, requestId) {
  requireAdmin_(context);
  var resourceType = String(payload.resourceType || '').toUpperCase();
  var resourceId = String(payload.resourceId || '');
  var publish = payload.publish !== false;
  var sheet = resourceType === 'ASSESSMENT' ? 'Assessments' : resourceType === 'COURSE' ? 'Courses' : '';
  var idField = resourceType === 'ASSESSMENT' ? 'assessment_id' : 'course_id';
  if (!sheet) throw createPlatformError_('VALIDATION_ERROR', 'Unsupported publish resource.', 400);
  var updated = updateRecord_(sheet, idField, resourceId, {status: publish ? 'PUBLISHED' : 'DRAFT', updated_at: nowIso_()});
  if (!updated && resourceType === 'COURSE') {
    var course = getCourseById_(resourceId);
    updated = appendRecord_('Courses', {
      course_id: course.course_id, track_id: course.track_id, academy_id: course.academy_id,
      slug: course.slug, title: course.title, level: course.level,
      status: publish ? 'PUBLISHED' : 'DRAFT', access_type: course.access_type,
      product_id: course.product_id || '', updated_at: nowIso_(), version: 1
    });
  }
  if (!updated) throw createPlatformError_('RESOURCE_NOT_FOUND', 'Publish resource was not found.', 404);
  if (resourceType === 'ASSESSMENT') {
    findRecords_('Questions', function(row) { return row.assessment_id === resourceId; }).forEach(function(row) {
      updateRecord_('Questions', 'question_id', row.question_id, {status: publish ? 'PUBLISHED' : 'DRAFT', updated_at: nowIso_()});
    });
  }
  writeAudit_(requestId, context.user.user_id, publish ? 'RESOURCE_PUBLISHED' : 'RESOURCE_UNPUBLISHED', resourceType, resourceId, null, 'SUCCESS', {});
  return {resource_type: resourceType, resource_id: resourceId, status: updated.status};
}

function adminSummary_(context) {
  requireAdmin_(context);
  return {
    academies: getPublicAcademies_(), tracks: getPublicTracks_(''), courses: getPublicCourses_(''),
    learners: readRows_('Users').map(function(row) { return {user_id: row.user_id, email: row.email_normalized, status: row.account_status}; }),
    enrollments: readRows_('Enrollments'), assessments: readRows_('Assessments'),
    certificates: readRows_('Certificates')
  };
}
