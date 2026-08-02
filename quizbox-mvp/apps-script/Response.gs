function successResponse_(data, requestId, meta) {
  return jsonOutput_({
    ok: true,
    data: data,
    error: null,
    requestId: requestId,
    meta: Object.assign({apiVersion: QB_CONFIG.API_VERSION}, meta || {})
  });
}

function errorResponse_(error, requestId) {
  var status = error.platformStatus || 500;
  return jsonOutput_({
    ok: false,
    data: null,
    error: {
      code: error.platformCode || 'INTERNAL_ERROR',
      message: status >= 500 ? 'The platform could not complete this request.' : error.message,
      details: status >= 500 ? null : (error.platformDetails || null)
    },
    requestId: requestId,
    meta: {apiVersion: QB_CONFIG.API_VERSION, status: status}
  });
}

function jsonOutput_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

