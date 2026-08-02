function createRequestId_() {
  return 'req_' + Utilities.getUuid().replace(/-/g, '');
}

function nowIso_() {
  return new Date().toISOString();
}

function assertNonEmpty_(value, code, message) {
  if (value === null || value === undefined || String(value).trim() === '') {
    throw createPlatformError_(code, message);
  }
}

function createPlatformError_(code, message, status, details) {
  var error = new Error(message);
  error.platformCode = code || 'INTERNAL_ERROR';
  error.platformStatus = status || 500;
  error.platformDetails = details || null;
  return error;
}

function parseJson_(text, code) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw createPlatformError_(code || 'CONTENT_INTEGRITY_ERROR', 'Registry JSON is invalid.', 500);
  }
}

function sha256Hex_(text) {
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8);
  return digest.map(function(byte) {
    var normalized = byte < 0 ? byte + 256 : byte;
    return ('0' + normalized.toString(16)).slice(-2);
  }).join('');
}

function randomToken_() {
  return [
    Utilities.getUuid(), Utilities.getUuid(), Utilities.getUuid(),
    String(new Date().getTime()), String(Math.random())
  ].join(':').replace(/-/g, '');
}

function normalizeEmail_(email) {
  return String(email || '').trim().toLowerCase();
}

function validateEmail_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function safeEqual_(left, right) {
  left = String(left || '');
  right = String(right || '');
  if (left.length !== right.length) return false;
  var result = 0;
  for (var index = 0; index < left.length; index += 1) {
    result |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return result === 0;
}

function getRequestBody_(event) {
  if (!event || !event.postData || !event.postData.contents) return {};
  return parseJson_(event.postData.contents, 'VALIDATION_ERROR');
}
