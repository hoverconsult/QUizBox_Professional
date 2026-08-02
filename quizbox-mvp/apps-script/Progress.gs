function updateProgress_(context, payload, requestId) {
  var courseId = String(payload.courseId || '');
  var moduleId = String(payload.moduleId || '');
  var lessonId = String(payload.lessonId || '');
  var enrollment = findOne_('Enrollments', function(row) {
    return row.user_id === context.user.user_id && row.course_id === courseId && row.status === 'ACTIVE';
  });
  if (!enrollment) throw createPlatformError_('FORBIDDEN', 'Active enrollment is required.', 403);
  var lesson = getLessonById_(lessonId, courseId);
  if (lesson.module_id !== moduleId) throw createPlatformError_('VALIDATION_ERROR', 'Lesson does not belong to the supplied module.', 400);
  var existing = findOne_('Progress', function(row) {
    return row.user_id === context.user.user_id && row.course_id === courseId && row.lesson_id === lessonId;
  });
  var timestamp = nowIso_();
  var status = payload.completed ? 'COMPLETED' : 'STARTED';
  var position = Math.max(0, Math.min(Number(payload.lastPosition || 0), 100));
  if (existing) {
    existing = updateRecord_('Progress', 'progress_id', existing.progress_id, {
      status: existing.status === 'COMPLETED' ? 'COMPLETED' : status,
      lesson_completed_at: payload.completed ? (existing.lesson_completed_at || timestamp) : existing.lesson_completed_at,
      last_position: position,
      last_updated_at: timestamp,
      updated_at: timestamp,
      version: Number(existing.version || 1) + 1
    });
  } else {
    existing = {
      progress_id: 'prg_' + Utilities.getUuid(),
      user_id: context.user.user_id,
      enrollment_id: enrollment.enrollment_id,
      academy_id: enrollment.academy_id,
      track_id: enrollment.track_id,
      course_id: courseId,
      module_id: moduleId,
      lesson_id: lessonId,
      status: status,
      lesson_started_at: timestamp,
      lesson_completed_at: payload.completed ? timestamp : '',
      last_position: position,
      last_updated_at: timestamp,
      created_at: timestamp,
      updated_at: timestamp,
      version: 1
    };
    appendRecord_('Progress', existing);
  }
  writeAudit_(requestId, context.user.user_id, 'PROGRESS_UPDATED', 'LESSON', lessonId, enrollment, 'SUCCESS', {status: existing.status});
  return buildProgressSummary_(context.user.user_id, courseId);
}

function buildProgressSummary_(userId, courseId) {
  var rows = findRecords_('Progress', function(row) {
    return row.user_id === userId && (!courseId || row.course_id === courseId);
  });
  var enrollments = getUserEnrollments_(userId).filter(function(row) { return row.status === 'ACTIVE'; });
  var courseSummaries = enrollments.map(function(enrollment) {
    var course = getCourseById_(enrollment.course_id);
    var lessonIds = [];
    (course.modules || []).forEach(function(module) {
      (module.lessons || []).forEach(function(lesson) { lessonIds.push(lesson.lesson_id); });
    });
    var courseRows = rows.filter(function(row) { return row.course_id === course.course_id; });
    var completed = courseRows.filter(function(row) { return row.status === 'COMPLETED'; }).length;
    var last = courseRows.sort(function(left, right) {
      return String(right.last_updated_at).localeCompare(String(left.last_updated_at));
    })[0] || null;
    return {
      course_id: course.course_id,
      track_id: course.track_id,
      academy_id: course.academy_id,
      title: course.title,
      completed_lessons: completed,
      total_lessons: lessonIds.length,
      completion_percent: lessonIds.length ? Math.round(completed / lessonIds.length * 100) : 0,
      last_lesson_id: last ? last.lesson_id : null,
      last_module_id: last ? last.module_id : null,
      last_position: last ? Number(last.last_position || 0) : 0,
      last_updated_at: last ? last.last_updated_at : enrollment.enrolled_at
    };
  });
  return {
    courses: courseSummaries,
    tracks: aggregateProgress_(courseSummaries, 'track_id'),
    academies: aggregateProgress_(courseSummaries, 'academy_id')
  };
}

function aggregateProgress_(courses, key) {
  var groups = {};
  courses.forEach(function(course) {
    if (!groups[course[key]]) groups[course[key]] = {id: course[key], completed: 0, total: 0};
    groups[course[key]].completed += course.completed_lessons;
    groups[course[key]].total += course.total_lessons;
  });
  return Object.keys(groups).map(function(id) {
    var group = groups[id];
    return {id: id, completion_percent: group.total ? Math.round(group.completed / group.total * 100) : 0};
  });
}

