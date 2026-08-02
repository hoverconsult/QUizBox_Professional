function writeAudit_(requestId, actorUserId, action, resourceType, resourceId, scope, outcome, metadata) {
  return appendRecord_('AuditLog', {
    audit_id: 'aud_' + Utilities.getUuid(),
    request_id: requestId || '',
    actor_user_id: actorUserId || '',
    action: action,
    resource_type: resourceType || '',
    resource_id: resourceId || '',
    academy_id: scope && scope.academy_id ? scope.academy_id : '',
    track_id: scope && scope.track_id ? scope.track_id : '',
    outcome: outcome || 'SUCCESS',
    metadata_json: JSON.stringify(metadata || {}),
    occurred_at: nowIso_()
  });
}

