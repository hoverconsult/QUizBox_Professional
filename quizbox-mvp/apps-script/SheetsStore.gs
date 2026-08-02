var QB_BOOTSTRAP_SHEETS = Object.freeze({
  Academies: [
    'academy_id', 'slug', 'name', 'description', 'status',
    'image_resource_id', 'created_at', 'updated_at', 'version'
  ],
  LearningTracks: [
    'track_id', 'academy_id', 'slug', 'name', 'description',
    'professional_domain', 'status', 'schema_version', 'default_locale',
    'source_version', 'registry_version', 'created_at', 'updated_at', 'version'
  ],
  Courses: [
    'course_id', 'track_id', 'academy_id', 'slug', 'title', 'level',
    'status', 'access_type', 'product_id', 'updated_at', 'version'
  ],
  Users: [
    'user_id', 'email_normalized', 'password_hash', 'password_salt',
    'account_status', 'platform_role', 'created_at', 'updated_at', 'version'
  ],
  Profiles: [
    'profile_id', 'user_id', 'display_name', 'bio', 'locale',
    'created_at', 'updated_at', 'version'
  ],
  Sessions: [
    'session_id', 'user_id', 'token_hash', 'expires_at', 'last_seen_at',
    'revoked_at', 'created_at', 'updated_at', 'version'
  ],
  Enrollments: [
    'enrollment_id', 'user_id', 'academy_id', 'track_id', 'course_id',
    'status', 'enrolled_at', 'unenrolled_at', 'created_at', 'updated_at', 'version'
  ],
  Progress: [
    'progress_id', 'user_id', 'enrollment_id', 'academy_id', 'track_id',
    'course_id', 'module_id', 'lesson_id', 'status', 'lesson_started_at',
    'lesson_completed_at', 'last_position', 'last_updated_at', 'created_at',
    'updated_at', 'version'
  ],
  AuditLog: [
    'audit_id', 'request_id', 'actor_user_id', 'action', 'resource_type',
    'resource_id', 'academy_id', 'track_id', 'outcome', 'metadata_json',
    'occurred_at'
  ],
  Assessments: [
    'assessment_id', 'course_id', 'module_id', 'title', 'question_count',
    'passing_score', 'maximum_attempts', 'feedback_mode', 'status',
    'created_at', 'updated_at', 'version'
  ],
  Questions: [
    'question_id', 'assessment_id', 'question_type', 'question_text',
    'options_json', 'correct_answer_json', 'competency_id', 'status',
    'created_at', 'updated_at', 'version'
  ],
  AssessmentAttempts: [
    'attempt_id', 'assessment_id', 'course_id', 'user_id', 'question_order_json',
    'responses_json', 'score', 'status', 'feedback_json', 'started_at',
    'submitted_at', 'created_at', 'updated_at', 'version'
  ],
  LearnerCompetencies: [
    'learner_competency_id', 'user_id', 'competency_id', 'academy_id',
    'track_id', 'course_id', 'score', 'evidence_count', 'formula_version',
    'calculated_at', 'created_at', 'updated_at', 'version'
  ],
  Certificates: [
    'certificate_id', 'verification_code', 'user_id', 'academy_id', 'track_id',
    'course_id', 'learner_name', 'completion_percent', 'status', 'issued_at',
    'revoked_at', 'created_at', 'updated_at', 'version'
  ],
  Products: [
    'product_id', 'product_type', 'target_id', 'title', 'status',
    'created_at', 'updated_at', 'version'
  ],
  PaymentRegistry: [
    'payment_id', 'user_id', 'product_id', 'provider', 'provider_reference',
    'amount_minor', 'currency', 'status', 'verified_at', 'created_at',
    'updated_at', 'version'
  ],
  Entitlements: [
    'entitlement_id', 'user_id', 'product_id', 'course_id', 'source', 'status',
    'starts_at', 'expires_at', 'granted_by', 'payment_id', 'created_at',
    'updated_at', 'version'
  ],
  PromptSubmissions: [
    'submission_id', 'prompt_lab_id', 'user_id', 'academy_id', 'track_id',
    'course_id', 'module_id', 'response_text', 'status', 'submitted_at',
    'created_at', 'updated_at', 'version'
  ],
  RegistryState: [
    'registry_id', 'registry_version', 'sha256', 'status',
    'activated_at', 'activated_by'
  ],
  SchemaMigrations: [
    'migration_id', 'from_version', 'to_version', 'checksum',
    'status', 'applied_at', 'applied_by', 'notes'
  ]
});

function getDatastore_() {
  var config = getPlatformConfig_();
  assertNonEmpty_(config.spreadsheetId, 'DATASTORE_NOT_CONFIGURED', 'QB_SPREADSHEET_ID is not configured.');
  try {
    return SpreadsheetApp.openById(config.spreadsheetId);
  } catch (error) {
    throw createPlatformError_('DATASTORE_UNAVAILABLE', 'The configured datastore is unavailable.', 500);
  }
}

function ensureSheet_(spreadsheet, name, headers) {
  var sheet = spreadsheet.getSheetByName(name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return {name: name, created: true, headersAdded: headers.length};
  }
  var current = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length)).getValues()[0];
  headers.forEach(function(header, index) {
    if (!current[index]) sheet.getRange(1, index + 1).setValue(header);
    else if (current[index] !== header) {
      throw createPlatformError_('SCHEMA_CONFLICT', 'Header conflict in ' + name + ' at column ' + (index + 1) + '.', 409);
    }
  });
  return {name: name, created: false, headersAdded: 0};
}

function readRows_(sheetName) {
  var sheet = getDatastore_().getSheetByName(sheetName);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var values = sheet.getDataRange().getValues();
  var headers = values.shift();
  return values.filter(function(row) {
    return row.some(function(cell) { return cell !== ''; });
  }).map(function(row) {
    var record = {};
    headers.forEach(function(header, index) { record[header] = row[index]; });
    return record;
  });
}

function replaceRows_(sheetName, records) {
  var sheet = getDatastore_().getSheetByName(sheetName);
  if (!sheet) throw createPlatformError_('DATASTORE_SCHEMA_MISSING', 'Missing sheet: ' + sheetName, 500);
  var headers = QB_BOOTSTRAP_SHEETS[sheetName];
  if (sheet.getLastRow() > 1) sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).clearContent();
  if (!records.length) return;
  var values = records.map(function(record) {
    return headers.map(function(header) {
      var value = record[header];
      return value === undefined || value === null ? '' : value;
    });
  });
  sheet.getRange(2, 1, values.length, headers.length).setValues(values);
}

function appendRegistryState_(record) {
  var sheet = getDatastore_().getSheetByName('RegistryState');
  var headers = QB_BOOTSTRAP_SHEETS.RegistryState;
  sheet.appendRow(headers.map(function(header) { return record[header] === undefined ? '' : record[header]; }));
}

function appendRecord_(sheetName, record) {
  var spreadsheet = getDatastore_();
  var sheet = spreadsheet.getSheetByName(sheetName);
  var headers = QB_BOOTSTRAP_SHEETS[sheetName];
  if (!sheet || !headers) throw createPlatformError_('DATASTORE_SCHEMA_MISSING', 'Missing sheet: ' + sheetName, 500);
  sheet.appendRow(headers.map(function(header) {
    var value = record[header];
    return value === undefined || value === null ? '' : value;
  }));
  return record;
}

function findRecords_(sheetName, predicate) {
  return readRows_(sheetName).filter(predicate);
}

function findOne_(sheetName, predicate) {
  var rows = findRecords_(sheetName, predicate);
  return rows.length ? rows[0] : null;
}

function updateRecord_(sheetName, idField, idValue, updates) {
  var sheet = getDatastore_().getSheetByName(sheetName);
  var headers = QB_BOOTSTRAP_SHEETS[sheetName];
  if (!sheet || sheet.getLastRow() < 2) return null;
  var idColumn = headers.indexOf(idField);
  if (idColumn < 0) throw createPlatformError_('DATASTORE_SCHEMA_MISSING', 'Unknown ID field.', 500);
  var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, headers.length).getValues();
  for (var rowIndex = 0; rowIndex < values.length; rowIndex += 1) {
    if (String(values[rowIndex][idColumn]) !== String(idValue)) continue;
    Object.keys(updates).forEach(function(field) {
      var column = headers.indexOf(field);
      if (column >= 0) values[rowIndex][column] = updates[field];
    });
    sheet.getRange(rowIndex + 2, 1, 1, headers.length).setValues([values[rowIndex]]);
    var record = {};
    headers.forEach(function(header, index) { record[header] = values[rowIndex][index]; });
    return record;
  }
  return null;
}
