function runInitialSetup() {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var spreadsheet = getDatastore_();
    var results = Object.keys(QB_BOOTSTRAP_SHEETS).map(function(name) {
      return ensureSheet_(spreadsheet, name, QB_BOOTSTRAP_SHEETS[name]);
    });
    recordBootstrapMigration_(spreadsheet);
    return {
      ok: true,
      schemaVersion: QB_CONFIG.SCHEMA_VERSION,
      spreadsheetId: spreadsheet.getId(),
      sheets: results
    };
  } finally {
    lock.releaseLock();
  }
}

function recordBootstrapMigration_(spreadsheet) {
  var sheet = spreadsheet.getSheetByName('SchemaMigrations');
  var migrationId = 'QB-M3-ASSESS-CERT-COMMERCIAL-001';
  if (sheet.getLastRow() > 1) {
    var ids = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().flat();
    if (ids.indexOf(migrationId) >= 0) return;
  }
  sheet.appendRow([
    migrationId, 'quizbox.sheets.v1+m2', 'quizbox.sheets.v1+m3', 'contract-defined',
    'APPLIED', nowIso_(), Session.getEffectiveUser().getEmail() || 'system',
    'Milestone 3 assessment, competency, certificate, commercial, prompt, and admin tables'
  ]);
}

function runBootstrapHealthCheck() {
  var config = getPlatformConfig_();
  var result = {
    environment: config.environment,
    datastoreConfigured: Boolean(config.spreadsheetId),
    registryConfigured: Boolean(config.registryFileId),
    datastoreReady: false,
    registryReady: false
  };
  if (result.datastoreConfigured) {
    var spreadsheet = getDatastore_();
    result.datastoreReady = Object.keys(QB_BOOTSTRAP_SHEETS).every(function(name) {
      return Boolean(spreadsheet.getSheetByName(name));
    });
  }
  if (result.registryConfigured) {
    var registry = loadGlobalContentRegistry_();
    result.registryReady = registry.tracks.length > 0;
    result.trackCount = registry.tracks.length;
  }
  return result;
}
