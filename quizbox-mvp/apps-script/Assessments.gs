function listCourseAssessments_(courseId) {
  return findRecords_('Assessments', function(row) {
    return row.course_id === courseId && row.status === 'PUBLISHED';
  }).map(function(row) {
    return {assessment_id: row.assessment_id, course_id: row.course_id, module_id: row.module_id || null, title: row.title, question_count: Number(row.question_count), passing_score: Number(row.passing_score), maximum_attempts: Number(row.maximum_attempts), feedback_mode: row.feedback_mode};
  });
}

function startAssessment_(context, payload) {
  var assessmentId = String(payload.assessmentId || '');
  var assessment = findOne_('Assessments', function(row) { return row.assessment_id === assessmentId && row.status === 'PUBLISHED'; });
  if (!assessment) throw createPlatformError_('RESOURCE_NOT_FOUND', 'Assessment was not found.', 404);
  requireActiveEnrollment_(context.user.user_id, assessment.course_id);
  var attempts = findRecords_('AssessmentAttempts', function(row) { return row.user_id === context.user.user_id && row.assessment_id === assessmentId; });
  if (attempts.length >= Number(assessment.maximum_attempts || 3)) throw createPlatformError_('ATTEMPT_LIMIT_REACHED', 'Maximum attempts reached.', 409);
  var questions = findRecords_('Questions', function(row) { return row.assessment_id === assessmentId && row.status === 'PUBLISHED'; });
  questions = shuffleQuestions_(questions).slice(0, Number(assessment.question_count || questions.length));
  var timestamp = nowIso_();
  var attempt = {
    attempt_id: 'att_' + Utilities.getUuid(), assessment_id: assessmentId,
    course_id: assessment.course_id, user_id: context.user.user_id,
    question_order_json: JSON.stringify(questions.map(function(q) { return q.question_id; })),
    responses_json: '{}', score: '', status: 'STARTED', feedback_json: '{}',
    started_at: timestamp, submitted_at: '', created_at: timestamp,
    updated_at: timestamp, version: 1
  };
  appendRecord_('AssessmentAttempts', attempt);
  return {attempt_id: attempt.attempt_id, assessment: publicAssessment_(assessment, questions)};
}

function submitAssessment_(context, payload, requestId) {
  var attempt = findOne_('AssessmentAttempts', function(row) { return row.attempt_id === payload.attemptId && row.user_id === context.user.user_id; });
  if (!attempt) throw createPlatformError_('RESOURCE_NOT_FOUND', 'Assessment attempt was not found.', 404);
  if (attempt.status !== 'STARTED') throw createPlatformError_('ATTEMPT_FINALIZED', 'Assessment attempt is already finalized.', 409);
  var assessment = findOne_('Assessments', function(row) { return row.assessment_id === attempt.assessment_id; });
  var order = JSON.parse(attempt.question_order_json);
  var questions = findRecords_('Questions', function(row) { return order.indexOf(row.question_id) >= 0; });
  var responses = payload.responses || {};
  var earned = 0;
  var gradable = 0;
  var evidence = [];
  questions.forEach(function(question) {
    var type = question.question_type;
    if (type === 'SCENARIO') return;
    gradable += 1;
    var expected = JSON.parse(question.correct_answer_json);
    var actual = responses[question.question_id];
    var correct = JSON.stringify(normalizeAnswer_(actual)) === JSON.stringify(normalizeAnswer_(expected));
    if (correct) earned += 1;
    if (question.competency_id) evidence.push({competency_id: question.competency_id, score: correct ? 100 : 0});
  });
  var score = gradable ? Math.round(earned / gradable * 100) : 0;
  var passed = score >= Number(assessment.passing_score || 70);
  var feedback = assessment.feedback_mode === 'IMMEDIATE' ? {correct: earned, gradable: gradable} : {deferred: true};
  updateRecord_('AssessmentAttempts', 'attempt_id', attempt.attempt_id, {
    responses_json: JSON.stringify(responses), score: score,
    status: passed ? 'PASSED' : 'FAILED', feedback_json: JSON.stringify(feedback),
    submitted_at: nowIso_(), updated_at: nowIso_(), version: Number(attempt.version || 1) + 1
  });
  updateCompetencies_(context.user.user_id, assessment.course_id, evidence);
  writeAudit_(requestId, context.user.user_id, 'ASSESSMENT_SUBMITTED', 'ASSESSMENT', assessment.assessment_id, null, passed ? 'PASSED' : 'FAILED', {score: score});
  return {attempt_id: attempt.attempt_id, score: score, passed: passed, feedback: feedback};
}

function publicAssessment_(assessment, questions) {
  return {
    assessment_id: assessment.assessment_id, title: assessment.title,
    passing_score: Number(assessment.passing_score), maximum_attempts: Number(assessment.maximum_attempts),
    feedback_mode: assessment.feedback_mode,
    questions: questions.map(function(question) {
      return {question_id: question.question_id, type: question.question_type, question: question.question_text, options: JSON.parse(question.options_json || '[]')};
    })
  };
}

function shuffleQuestions_(questions) {
  var copy = questions.slice();
  for (var index = copy.length - 1; index > 0; index -= 1) {
    var target = Math.floor(Math.random() * (index + 1));
    var value = copy[index]; copy[index] = copy[target]; copy[target] = value;
  }
  return copy;
}

function normalizeAnswer_(answer) {
  return Array.isArray(answer) ? answer.slice().map(String).sort() : String(answer);
}

