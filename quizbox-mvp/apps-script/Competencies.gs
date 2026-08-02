function updateCompetencies_(userId, courseId, evidence) {
  if (!evidence.length) return [];
  var course = getCourseById_(courseId);
  return evidence.map(function(item) {
    var existing = findOne_('LearnerCompetencies', function(row) { return row.user_id === userId && row.competency_id === item.competency_id && row.course_id === courseId; });
    var count = existing ? Number(existing.evidence_count || 0) + 1 : 1;
    var oldScore = existing ? Number(existing.score || 0) : 0;
    var score = Math.round((oldScore * (count - 1) + item.score) / count);
    if (existing) return updateRecord_('LearnerCompetencies', 'learner_competency_id', existing.learner_competency_id, {score: score, evidence_count: count, calculated_at: nowIso_(), updated_at: nowIso_(), version: Number(existing.version || 1) + 1});
    var timestamp = nowIso_();
    return appendRecord_('LearnerCompetencies', {
      learner_competency_id: 'lco_' + Utilities.getUuid(), user_id: userId,
      competency_id: item.competency_id, academy_id: course.academy_id,
      track_id: course.track_id, course_id: courseId, score: score,
      evidence_count: count, formula_version: 'M3-MEAN-V1',
      calculated_at: timestamp, created_at: timestamp, updated_at: timestamp, version: 1
    });
  });
}

function getCompetencies_(userId) {
  return findRecords_('LearnerCompetencies', function(row) { return row.user_id === userId; });
}

