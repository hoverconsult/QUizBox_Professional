function routeGet_(event, requestId) {
  var route = normalizeRoute_(event);
  var parameters = event && event.parameter ? event.parameter : {};
  if (route === '/api/v1/health') return handleHealth_(requestId);
  if (route === '/api/v1/academies') {
    return successResponse_({academies: getPublicAcademies_()}, requestId);
  }
  if (route === '/api/v1/tracks') {
    return successResponse_({tracks: getPublicTracks_(parameters.academyId || '')}, requestId);
  }
  if (route === '/api/v1/courses') {
    return successResponse_({courses: getPublicCourses_(parameters.trackId || '')}, requestId);
  }
  if (route.indexOf('/api/v1/course/') === 0) {
    return successResponse_({course: getCourseById_(decodeURIComponent(route.slice('/api/v1/course/'.length)))}, requestId);
  }
  if (route.indexOf('/api/v1/lesson/') === 0) {
    var lessonContext = requireSession_(event, {});
    var lessonId = decodeURIComponent(route.slice('/api/v1/lesson/'.length));
    requireActiveEnrollment_(lessonContext.user.user_id, parameters.courseId || '');
    return successResponse_({lesson: getLessonById_(lessonId, parameters.courseId || '')}, requestId, sessionMeta_(lessonContext));
  }
  if (route === '/api/v1/me') {
    var meContext = requireSession_(event, {});
    return successResponse_({user: getCurrentUser_(meContext)}, requestId, sessionMeta_(meContext));
  }
  if (route === '/api/v1/progress') {
    var progressContext = requireSession_(event, {});
    return successResponse_({progress: buildProgressSummary_(progressContext.user.user_id, parameters.courseId || '')}, requestId, sessionMeta_(progressContext));
  }
  if (route === '/api/v1/dashboard') {
    var dashboardContext = requireSession_(event, {});
    return successResponse_({dashboard: getDashboard_(dashboardContext)}, requestId, sessionMeta_(dashboardContext));
  }
  if (route.indexOf('/api/v1/certificates/verify/') === 0) {
    return successResponse_(verifyCertificate_(decodeURIComponent(route.slice('/api/v1/certificates/verify/'.length))), requestId);
  }
  if (route === '/api/v1/assessments') {
    var assessmentContext = requireSession_(event, {});
    requireActiveEnrollment_(assessmentContext.user.user_id, parameters.courseId || '');
    return successResponse_({assessments: listCourseAssessments_(parameters.courseId || '')}, requestId, sessionMeta_(assessmentContext));
  }
  if (route === '/api/v1/competencies') {
    var competencyContext = requireSession_(event, {});
    return successResponse_({competencies: getCompetencies_(competencyContext.user.user_id)}, requestId, sessionMeta_(competencyContext));
  }
  if (route === '/api/v1/prompt-labs/history') {
    var promptContext = requireSession_(event, {});
    return successResponse_({submissions: getPromptHistory_(promptContext.user.user_id, parameters.courseId || '')}, requestId, sessionMeta_(promptContext));
  }
  if (route === '/api/v1/purchases') {
    var purchaseContext = requireSession_(event, {});
    return successResponse_({purchases: getPurchaseHistory_(purchaseContext.user.user_id)}, requestId, sessionMeta_(purchaseContext));
  }
  if (route === '/api/v1/admin/summary') {
    var adminContext = requireSession_(event, {});
    return successResponse_({admin: adminSummary_(adminContext)}, requestId, sessionMeta_(adminContext));
  }
  throw createPlatformError_('RESOURCE_NOT_FOUND', 'The requested API route does not exist.', 404);
}

function routePost_(event, requestId) {
  var route = normalizeRoute_(event);
  var body = getRequestBody_(event);
  if (route === '/api/v1/auth/register') return successResponse_(registerUser_(body, requestId), requestId);
  if (route === '/api/v1/auth/login') return successResponse_(loginUser_(body, requestId), requestId);
  if (route === '/api/v1/auth/logout') return successResponse_(logoutUser_(event, body, requestId), requestId);
  if (route === '/api/v1/auth/reset') return successResponse_(resetPasswordSkeleton_(body, requestId), requestId);
  var context = requireSession_(event, body);
  if (route === '/api/v1/enroll') {
    return successResponse_(body.action === 'UNENROLL' ? unenrollUser_(context, body, requestId) : enrollUser_(context, body, requestId), requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/progress/update') {
    return successResponse_({progress: updateProgress_(context, body, requestId)}, requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/assessments/start') {
    return successResponse_(startAssessment_(context, body), requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/assessments/submit') {
    return successResponse_(submitAssessment_(context, body, requestId), requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/certificates/issue') {
    return successResponse_({certificate: issueCertificate_(context, body, requestId)}, requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/prompt-labs/submit') {
    return successResponse_({submission: submitPromptLab_(context, body, requestId)}, requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/commercial/paystack/interface') {
    return successResponse_(createPaystackInterfaceRequest_(body), requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/admin/assessments') {
    return successResponse_(adminCreateAssessment_(context, body, requestId), requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/admin/publish') {
    return successResponse_(adminPublish_(context, body, requestId), requestId, sessionMeta_(context));
  }
  if (route === '/api/v1/admin/entitlements') {
    return successResponse_({entitlement: grantEntitlement_(context, body, requestId)}, requestId, sessionMeta_(context));
  }
  throw createPlatformError_('RESOURCE_NOT_FOUND', 'The requested API route does not exist.', 404);
}

function sessionMeta_(context) {
  return context && context.renewedToken ? {
    sessionRenewed: true,
    renewedToken: context.renewedToken,
    expiresAt: context.session.expires_at
  } : {};
}

function normalizeRoute_(event) {
  var parameterRoute = event && event.parameter ? event.parameter.route : '';
  var pathRoute = event && event.pathInfo ? '/' + String(event.pathInfo).replace(/^\/+/, '') : '';
  var route = parameterRoute || pathRoute || '/api/v1/health';
  route = '/' + String(route).replace(/^\/+|\/+$/g, '');
  return route;
}

function handleHealth_(requestId) {
  var config = getPlatformConfig_();
  var registry = null;
  var registryError = null;
  try {
    registry = loadGlobalContentRegistry_();
  } catch (error) {
    registryError = error.platformCode || 'REGISTRY_UNAVAILABLE';
  }
  return successResponse_({
    service: 'quizbox-platform-api',
    status: registry ? 'ready' : 'degraded',
    environment: config.environment,
    apiVersion: QB_CONFIG.API_VERSION,
    schemaVersion: QB_CONFIG.SCHEMA_VERSION,
    registry: {
      configured: Boolean(config.registryFileId),
      ready: Boolean(registry),
      trackCount: registry ? registry.tracks.length : 0,
      errorCode: registryError
    },
    datastore: {
      configured: Boolean(config.spreadsheetId)
    },
    driveContent: validateDriveContentRegistry_(),
    timestamp: nowIso_()
  }, requestId);
}
