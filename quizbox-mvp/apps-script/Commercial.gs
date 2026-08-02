function hasCourseEntitlement_(userId, course) {
  if (course.access_type === 'FREE') return true;
  return Boolean(findOne_('Entitlements', function(row) {
    var active = row.user_id === userId && row.course_id === course.course_id && row.status === 'ACTIVE';
    var inDate = !row.starts_at || new Date(row.starts_at) <= new Date();
    var notExpired = !row.expires_at || new Date(row.expires_at) > new Date();
    return active && inDate && notExpired;
  }));
}

function requireCourseAccess_(userId, course) {
  if (!hasCourseEntitlement_(userId, course)) {
    throw createPlatformError_('ENTITLEMENT_REQUIRED', 'Premium course entitlement is required.', 403);
  }
}

function grantEntitlement_(context, payload, requestId) {
  requireAdmin_(context);
  var course = getCourseById_(String(payload.courseId || ''));
  var timestamp = nowIso_();
  var record = {
    entitlement_id: 'ent_' + Utilities.getUuid(), user_id: String(payload.userId || ''),
    product_id: course.product_id || '', course_id: course.course_id,
    source: String(payload.source || 'ADMIN'), status: 'ACTIVE',
    starts_at: timestamp, expires_at: payload.expiresAt || '',
    granted_by: context.user.user_id, payment_id: payload.paymentId || '',
    created_at: timestamp, updated_at: timestamp, version: 1
  };
  assertNonEmpty_(record.user_id, 'VALIDATION_ERROR', 'User ID is required.');
  appendRecord_('Entitlements', record);
  writeAudit_(requestId, context.user.user_id, 'ENTITLEMENT_GRANTED', 'COURSE', course.course_id, course, 'SUCCESS', {userId: record.user_id});
  return record;
}

function getPurchaseHistory_(userId) {
  return findRecords_('PaymentRegistry', function(row) { return row.user_id === userId; }).map(function(row) {
    return {payment_id: row.payment_id, product_id: row.product_id, provider: row.provider, amount_minor: row.amount_minor, currency: row.currency, status: row.status, created_at: row.created_at};
  });
}

function createPaystackInterfaceRequest_(payload) {
  return {
    provider: 'PAYSTACK', implemented: false, product_id: payload.productId || null,
    message: 'Paystack adapter interface prepared; live gateway calls require a later configured provider module.'
  };
}

