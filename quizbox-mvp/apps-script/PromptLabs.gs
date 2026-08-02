function submitPromptLab_(context, payload, requestId) {
  requireActiveEnrollment_(context.user.user_id, String(payload.courseId || ''));
  var responseText = String(payload.responseText || '').trim();
  if (responseText.length < 10 || responseText.length > 20000) throw createPlatformError_('VALIDATION_ERROR', 'Prompt response must contain 10 to 20,000 characters.', 400);
  var course = getCourseById_(payload.courseId);
  var timestamp = nowIso_();
  var record = {
    submission_id: 'pls_' + Utilities.getUuid(), prompt_lab_id: String(payload.promptLabId || ''),
    user_id: context.user.user_id, academy_id: course.academy_id, track_id: course.track_id,
    course_id: course.course_id, module_id: String(payload.moduleId || ''),
    response_text: responseText, status: 'SUBMITTED', submitted_at: timestamp,
    created_at: timestamp, updated_at: timestamp, version: 1
  };
  appendRecord_('PromptSubmissions', record);
  writeAudit_(requestId, context.user.user_id, 'PROMPT_LAB_SUBMITTED', 'PROMPT_LAB', record.prompt_lab_id, course, 'SUCCESS', {});
  return record;
}

function getPromptHistory_(userId, courseId) {
  return findRecords_('PromptSubmissions', function(row) { return row.user_id === userId && (!courseId || row.course_id === courseId); });
}

