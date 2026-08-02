function loadGlobalContentRegistry_() {
  var config = getPlatformConfig_();
  assertNonEmpty_(config.registryFileId, 'REGISTRY_NOT_CONFIGURED', 'QB_GLOBAL_REGISTRY_FILE_ID is not configured.');
  var cache = CacheService.getScriptCache();
  var cacheKey = 'global-content-registry-v1';
  var cached = cache.get(cacheKey);
  if (cached) return parseJson_(cached);
  var text;
  try {
    text = DriveApp.getFileById(config.registryFileId).getBlob().getDataAsString('UTF-8');
  } catch (error) {
    throw createPlatformError_('REGISTRY_UNAVAILABLE', 'The configured Global Content Registry is unavailable.', 500);
  }
  var registry = parseJson_(text);
  validateGlobalRegistry_(registry);
  cache.put(cacheKey, JSON.stringify(registry), config.cacheSeconds);
  return registry;
}

function validateGlobalRegistry_(registry) {
  if (!registry || registry.schema_version !== QB_CONFIG.REGISTRY_SCHEMA_VERSION) {
    throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Unsupported registry schema version.', 500);
  }
  if (!Array.isArray(registry.academies) || !Array.isArray(registry.tracks)) {
    throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Registry academies or tracks are missing.', 500);
  }
  if (registry.invariants && registry.invariants.default_track_id) {
    throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'A universal registry cannot define a default track.', 500);
  }
  var academyIds = {};
  registry.academies.forEach(function(academy) {
    assertNonEmpty_(academy.academy_id, 'CONTENT_INTEGRITY_ERROR', 'Academy ID is missing.');
    if (academyIds[academy.academy_id]) throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Duplicate academy ID.', 500);
    academyIds[academy.academy_id] = true;
  });
  var trackIds = {};
  registry.tracks.forEach(function(track) {
    assertNonEmpty_(track.track_id, 'CONTENT_INTEGRITY_ERROR', 'Track ID is missing.');
    if (!academyIds[track.academy_id]) throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Track references an unknown academy.', 500);
    if (trackIds[track.track_id]) throw createPlatformError_('CONTENT_INTEGRITY_ERROR', 'Duplicate track ID.', 500);
    trackIds[track.track_id] = true;
  });
  return true;
}

function refreshGlobalContentRegistry() {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    CacheService.getScriptCache().remove('global-content-registry-v1');
    var registry = loadGlobalContentRegistry_();
    var timestamp = nowIso_();
    var academies = registry.academies.map(function(academy) {
      return {
        academy_id: academy.academy_id,
        slug: academy.slug,
        name: academy.name,
        description: academy.description || '',
        status: academy.status,
        image_resource_id: academy.image_resource_id || '',
        created_at: timestamp,
        updated_at: timestamp,
        version: registry.registry_version
      };
    });
    var tracks = registry.tracks.map(function(track) {
      return {
        track_id: track.track_id,
        academy_id: track.academy_id,
        slug: track.slug,
        name: track.name,
        description: track.description,
        professional_domain: track.professional_domain || '',
        status: track.lifecycle_status,
        schema_version: registry.schema_version,
        default_locale: track.default_locale || 'en',
        source_version: track.source_version || '',
        registry_version: registry.registry_version,
        created_at: timestamp,
        updated_at: timestamp,
        version: registry.registry_version
      };
    });
    replaceRows_('Academies', academies);
    replaceRows_('LearningTracks', tracks);
    appendRegistryState_({
      registry_id: registry.registry_id,
      registry_version: registry.registry_version,
      sha256: sha256Hex_(JSON.stringify(registry)),
      status: 'ACTIVE',
      activated_at: timestamp,
      activated_by: Session.getEffectiveUser().getEmail() || 'system'
    });
    return {ok: true, academyCount: academies.length, trackCount: tracks.length, registryVersion: registry.registry_version};
  } finally {
    lock.releaseLock();
  }
}

function getPublicAcademies_() {
  var registry = loadGlobalContentRegistry_();
  return registry.academies.map(function(academy) {
    return {
      academy_id: academy.academy_id,
      slug: academy.slug,
      name: academy.name,
      status: academy.status,
      track_count: academy.track_ids.length
    };
  });
}

function getPublicTracks_(academyId) {
  var registry = loadGlobalContentRegistry_();
  var academyNames = {};
  registry.academies.forEach(function(academy) { academyNames[academy.academy_id] = academy.name; });
  return registry.tracks.filter(function(track) {
    return !academyId || track.academy_id === academyId;
  }).map(function(track) {
    return {
      track_id: track.track_id,
      academy_id: track.academy_id,
      academy_name: academyNames[track.academy_id],
      slug: track.slug,
      name: track.name,
      description: track.description,
      lifecycle_status: track.lifecycle_status,
      course_count: track.course_count,
      available_levels: track.available_levels,
      validation_status: track.validation_status
    };
  });
}

