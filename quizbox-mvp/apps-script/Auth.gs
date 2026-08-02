var QB_SESSION_TTL_MS = 24 * 60 * 60 * 1000;
var QB_SESSION_RENEW_WINDOW_MS = 2 * 60 * 60 * 1000;
var QB_PASSWORD_ITERATIONS = 12000;

function hashPassword_(password, salt) {
  var config = getPlatformConfig_();
  assertNonEmpty_(config.passwordPepper, 'AUTH_NOT_CONFIGURED', 'QB_PASSWORD_PEPPER is not configured.');
  var hash = String(password) + ':' + salt + ':' + config.passwordPepper;
  for (var index = 0; index < QB_PASSWORD_ITERATIONS; index += 1) {
    hash = sha256Hex_(hash + ':' + index);
  }
  return hash;
}

function registerUser_(payload, requestId) {
  var email = normalizeEmail_(payload.email);
  var password = String(payload.password || '');
  var displayName = String(payload.displayName || '').trim();
  if (!validateEmail_(email)) throw createPlatformError_('VALIDATION_ERROR', 'Enter a valid email address.', 400);
  if (password.length < 10) throw createPlatformError_('VALIDATION_ERROR', 'Password must contain at least 10 characters.', 400);
  if (displayName.length < 2 || displayName.length > 100) throw createPlatformError_('VALIDATION_ERROR', 'Display name must contain 2 to 100 characters.', 400);
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    if (findOne_('Users', function(user) { return user.email_normalized === email; })) {
      throw createPlatformError_('CONFLICT', 'An account already exists for this email.', 409);
    }
    var timestamp = nowIso_();
    var userId = 'usr_' + Utilities.getUuid();
    var salt = randomToken_().slice(0, 48);
    appendRecord_('Users', {
      user_id: userId,
      email_normalized: email,
      password_hash: hashPassword_(password, salt),
      password_salt: salt,
      account_status: 'ACTIVE',
      platform_role: getPlatformConfig_().adminEmails.indexOf(email) >= 0 ? 'ADMIN' : 'LEARNER',
      created_at: timestamp,
      updated_at: timestamp,
      version: 1
    });
    appendRecord_('Profiles', {
      profile_id: 'pro_' + Utilities.getUuid(),
      user_id: userId,
      display_name: displayName,
      bio: '',
      locale: 'en',
      created_at: timestamp,
      updated_at: timestamp,
      version: 1
    });
    writeAudit_(requestId, userId, 'USER_REGISTERED', 'USER', userId, null, 'SUCCESS', {});
    return createSession_(userId);
  } finally {
    lock.releaseLock();
  }
}

function requireAdmin_(context) {
  if (!context || context.user.platform_role !== 'ADMIN') {
    throw createPlatformError_('FORBIDDEN', 'Administrator access is required.', 403);
  }
  return context;
}

function loginUser_(payload, requestId) {
  var email = normalizeEmail_(payload.email);
  var password = String(payload.password || '');
  var user = findOne_('Users', function(candidate) { return candidate.email_normalized === email; });
  if (!user || user.account_status !== 'ACTIVE' || !safeEqual_(hashPassword_(password, user.password_salt), user.password_hash)) {
    writeAudit_(requestId, user ? user.user_id : '', 'LOGIN_FAILED', 'USER', user ? user.user_id : '', null, 'DENIED', {});
    throw createPlatformError_('AUTH_INVALID_CREDENTIALS', 'Email or password is incorrect.', 401);
  }
  var session = createSession_(user.user_id);
  writeAudit_(requestId, user.user_id, 'LOGIN_SUCCEEDED', 'SESSION', session.session.session_id, null, 'SUCCESS', {});
  return session;
}

function createSession_(userId) {
  var token = randomToken_();
  var timestamp = nowIso_();
  var expiresAt = new Date(Date.now() + QB_SESSION_TTL_MS).toISOString();
  var record = {
    session_id: 'ses_' + Utilities.getUuid(),
    user_id: userId,
    token_hash: sha256Hex_(token),
    expires_at: expiresAt,
    last_seen_at: timestamp,
    revoked_at: '',
    created_at: timestamp,
    updated_at: timestamp,
    version: 1
  };
  appendRecord_('Sessions', record);
  return {
    token: token,
    expiresAt: expiresAt,
    session: {session_id: record.session_id, user_id: userId}
  };
}

function getSessionToken_(event, body) {
  return String(
    body && body.sessionToken ||
    event && event.parameter && event.parameter.sessionToken ||
    ''
  );
}

function requireSession_(event, body) {
  var token = getSessionToken_(event, body);
  if (!token) throw createPlatformError_('AUTH_REQUIRED', 'Sign in to continue.', 401);
  var tokenHash = sha256Hex_(token);
  var session = findOne_('Sessions', function(candidate) {
    return candidate.token_hash === tokenHash && !candidate.revoked_at;
  });
  if (!session || new Date(session.expires_at).getTime() <= Date.now()) {
    throw createPlatformError_('SESSION_EXPIRED', 'Your session has expired.', 401);
  }
  var updates = {last_seen_at: nowIso_(), updated_at: nowIso_(), version: Number(session.version || 1) + 1};
  var renewedToken = null;
  if (new Date(session.expires_at).getTime() - Date.now() < QB_SESSION_RENEW_WINDOW_MS) {
    renewedToken = randomToken_();
    updates.token_hash = sha256Hex_(renewedToken);
    updates.expires_at = new Date(Date.now() + QB_SESSION_TTL_MS).toISOString();
  }
  session = updateRecord_('Sessions', 'session_id', session.session_id, updates);
  var user = findOne_('Users', function(candidate) { return candidate.user_id === session.user_id; });
  if (!user || user.account_status !== 'ACTIVE') throw createPlatformError_('FORBIDDEN', 'This account is unavailable.', 403);
  return {session: session, user: user, renewedToken: renewedToken};
}

function logoutUser_(event, body, requestId) {
  var context = requireSession_(event, body);
  updateRecord_('Sessions', 'session_id', context.session.session_id, {
    revoked_at: nowIso_(), updated_at: nowIso_(), version: Number(context.session.version || 1) + 1
  });
  writeAudit_(requestId, context.user.user_id, 'LOGOUT', 'SESSION', context.session.session_id, null, 'SUCCESS', {});
  return {loggedOut: true};
}

function resetPasswordSkeleton_(payload, requestId) {
  var email = normalizeEmail_(payload.email);
  if (!validateEmail_(email)) throw createPlatformError_('VALIDATION_ERROR', 'Enter a valid email address.', 400);
  var user = findOne_('Users', function(candidate) { return candidate.email_normalized === email; });
  writeAudit_(requestId, user ? user.user_id : '', 'PASSWORD_RESET_REQUESTED', 'USER', user ? user.user_id : '', null, 'ACCEPTED', {});
  return {accepted: true, deliveryImplemented: false};
}
