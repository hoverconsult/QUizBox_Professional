function doGet(e) {
  var requestId = createRequestId_();
  try {
    return routeGet_(e || {}, requestId);
  } catch (error) {
    console.error(JSON.stringify({requestId: requestId, code: error.platformCode || 'INTERNAL_ERROR', message: error.message}));
    return errorResponse_(error, requestId);
  }
}

function doPost(e) {
  var requestId = createRequestId_();
  try {
    return routePost_(e || {}, requestId);
  } catch (error) {
    console.error(JSON.stringify({requestId: requestId, code: error.platformCode || 'INTERNAL_ERROR', message: error.message}));
    return errorResponse_(error, requestId);
  }
}
