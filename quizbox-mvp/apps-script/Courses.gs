function getPublicCourses_(trackId) {
  var config = getPlatformConfig_();
  var registry = loadGlobalContentRegistry_();
  var academyByTrack = {};
  registry.tracks.forEach(function(track) { academyByTrack[track.track_id] = track.academy_id; });
  var tracks = registry.tracks.filter(function(track) { return !trackId || track.track_id === trackId; });
  var courses = [];
  tracks.forEach(function(track) {
    var fileId = config.courseCatalogueFileIds[track.track_id];
    if (!fileId) return;
    var catalogue = readDriveJsonFile_(fileId, 'COURSE_CATALOGUE_UNAVAILABLE');
    (catalogue.courses || []).forEach(function(course) {
      var record = {
        course_id: course.course_id,
        track_id: track.track_id,
        academy_id: academyByTrack[track.track_id],
        slug: course.slug || course.course_slug || String(course.course_id).toLowerCase(),
        title: course.title,
        level: String(course.level || '').toUpperCase(),
        lifecycle_status: String(course.lifecycle_status || course.status || 'DRAFT').toUpperCase(),
        access_type: String(course.access_type || 'FREE').toUpperCase(),
        product_id: course.product_id || null
      };
      var overlay = findOne_('Courses', function(row) { return row.course_id === record.course_id; });
      if (overlay && overlay.status) record.lifecycle_status = overlay.status;
      courses.push(record);
    });
  });
  return courses;
}

function getCourseById_(courseId) {
  assertNonEmpty_(courseId, 'VALIDATION_ERROR', 'Course ID is required.');
  var summary = getPublicCourses_('').filter(function(course) { return course.course_id === courseId; })[0];
  if (!summary) throw createPlatformError_('RESOURCE_NOT_FOUND', 'Course was not found.', 404);
  var content = loadCourseContentIndex_(courseId);
  return Object.assign({}, summary, content);
}

function loadCourseContentIndex_(courseId) {
  var config = getPlatformConfig_();
  var folderId = config.courseFolderIds[courseId];
  if (!folderId) return {content_available: false, modules: []};
  var root;
  try { root = DriveApp.getFolderById(folderId); } catch (error) {
    throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Configured course folder is unavailable.', 500);
  }
  var manifest = readNamedJsonFromFolder_(root, 'course_manifest.json', true);
  var modulesDocument = readNamedJsonFromFolder_(root, 'modules.json', true);
  if (manifest.course_id !== courseId || modulesDocument.course_id && modulesDocument.course_id !== courseId) {
    throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Course manifest ID mismatch.', 500);
  }
  var modules = normalizeModules_(courseId, modulesDocument.modules || manifest.modules || []);
  return {
    content_available: true,
    content_version: manifest.version || manifest.content_version || 'legacy',
    estimated_duration_hours: manifest.estimated_duration_hours || null,
    target_roles: manifest.target_roles || [],
    completion_requirements: manifest.completion_requirements || {},
    modules: modules
  };
}

function normalizeModules_(courseId, modules) {
  return modules.map(function(module, moduleIndex) {
    var moduleNumber = moduleIndex + 1;
    var moduleId = module.module_id || (courseId + '-M' + ('0' + moduleNumber).slice(-2));
    var lessons = module.lessons || [{
      lesson_id: moduleId + '-L01',
      lesson_title: module.title || module.module_title,
      file: 'modules/module-' + ('0' + moduleNumber).slice(-2) + '/lesson-01.md'
    }];
    return {
      module_id: moduleId,
      sequence: moduleNumber,
      title: module.title || module.module_title,
      description: module.module_description || '',
      lessons: lessons.map(function(lesson, lessonIndex) {
        return {
          lesson_id: lesson.lesson_id || (moduleId + '-L' + ('0' + (lessonIndex + 1)).slice(-2)),
          sequence: lessonIndex + 1,
          title: lesson.title || lesson.lesson_title,
          file: lesson.file
        };
      })
    };
  });
}

function getLessonById_(lessonId, courseId) {
  var course = getCourseById_(courseId);
  var found = null;
  course.modules.some(function(module) {
    return module.lessons.some(function(lesson) {
      if (lesson.lesson_id !== lessonId) return false;
      found = Object.assign({module_id: module.module_id, module_title: module.title}, lesson);
      return true;
    });
  });
  if (!found) throw createPlatformError_('RESOURCE_NOT_FOUND', 'Lesson was not found.', 404);
  var folderId = getPlatformConfig_().courseFolderIds[courseId];
  var root = DriveApp.getFolderById(folderId);
  var markdown = readRelativeTextFile_(root, found.file);
  return Object.assign({}, found, {
    course_id: courseId,
    course_title: course.title,
    track_id: course.track_id,
    academy_id: course.academy_id,
    content_format: 'markdown',
    content: markdown
  });
}

function readDriveJsonFile_(fileId, errorCode) {
  try {
    return parseJson_(DriveApp.getFileById(fileId).getBlob().getDataAsString('UTF-8'), errorCode);
  } catch (error) {
    if (error.platformCode) throw error;
    throw createPlatformError_(errorCode || 'CONTENT_INTEGRITY_ERROR', 'Configured content file is unavailable.', 500);
  }
}

function readNamedJsonFromFolder_(folder, name, required) {
  var files = folder.getFilesByName(name);
  if (!files.hasNext()) {
    if (required) throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Missing content file: ' + name, 500);
    return null;
  }
  return parseJson_(files.next().getBlob().getDataAsString('UTF-8'));
}

function readRelativeTextFile_(root, relativePath) {
  var parts = String(relativePath || '').replace(/\\/g, '/').split('/').filter(Boolean);
  if (!parts.length || parts.indexOf('..') >= 0) throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Unsafe lesson path.', 500);
  var folder = root;
  for (var index = 0; index < parts.length - 1; index += 1) {
    var folders = folder.getFoldersByName(parts[index]);
    if (!folders.hasNext()) throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Missing lesson folder.', 500);
    folder = folders.next();
  }
  var files = folder.getFilesByName(parts[parts.length - 1]);
  if (!files.hasNext()) throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Missing lesson file.', 500);
  return files.next().getBlob().getDataAsString('UTF-8');
}

function validateDriveContentRegistry_() {
  var config = getPlatformConfig_();
  if (!config.driveRegistryFileId) return {configured: false, valid: false, errors: ['QB_DRIVE_REGISTRY_FILE_ID is not configured']};
  var registry = readDriveJsonFile_(config.driveRegistryFileId, 'DRIVE_REGISTRY_UNAVAILABLE');
  var errors = [];
  if (registry.schema_version !== 'quizbox.drive-registry.v1') errors.push('Unsupported Drive registry schema');
  (registry.tracks || []).forEach(function(track) {
    if (!track.track_id || !track.canonical_drive_path) errors.push('Invalid track Drive record');
  });
  return {configured: true, valid: errors.length === 0, errors: errors, trackCount: (registry.tracks || []).length};
}
