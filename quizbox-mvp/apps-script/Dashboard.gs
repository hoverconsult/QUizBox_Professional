function getDashboard_(context) {
  var enrollments = getUserEnrollments_(context.user.user_id);
  var progress = buildProgressSummary_(context.user.user_id, '');
  var activeCourses = progress.courses;
  var academyIds = {};
  var trackIds = {};
  activeCourses.forEach(function(course) {
    academyIds[course.academy_id] = true;
    trackIds[course.track_id] = true;
  });
  var allCourses = getPublicCourses_('');
  var enrolledIds = {};
  enrollments.forEach(function(row) { if (row.status === 'ACTIVE') enrolledIds[row.course_id] = true; });
  return {
    profile: getCurrentUser_(context),
    continue_learning: activeCourses.sort(function(left, right) {
      return String(right.last_updated_at).localeCompare(String(left.last_updated_at));
    }).slice(0, 3),
    academies: getPublicAcademies_().filter(function(item) { return academyIds[item.academy_id]; }),
    tracks: getPublicTracks_('').filter(function(item) { return trackIds[item.track_id]; }),
    courses: activeCourses,
    progress: progress,
    recommended_courses: allCourses.filter(function(course) {
      return course.access_type === 'FREE' && !enrolledIds[course.course_id];
    }).slice(0, 6),
    recent_activity: findRecords_('AuditLog', function(row) {
      return row.actor_user_id === context.user.user_id;
    }).sort(function(left, right) {
      return String(right.occurred_at).localeCompare(String(left.occurred_at));
    }).slice(0, 10).map(function(row) {
      return {action: row.action, resource_type: row.resource_type, resource_id: row.resource_id, occurred_at: row.occurred_at};
    })
  };
}
