var QB_CONFIG = Object.freeze({
  API_VERSION: 'v1',
  SCHEMA_VERSION: 'quizbox.sheets.v1',
  REGISTRY_SCHEMA_VERSION: 'quizbox.content-registry.v1',
  DEFAULT_ENV: 'development',
  DEFAULT_CACHE_SECONDS: 300,
  MAX_CACHE_SECONDS: 21600,
  PROPERTY_KEYS: Object.freeze({
    ENV: 'QB_ENV',
    SPREADSHEET_ID: 'QB_SPREADSHEET_ID',
    REGISTRY_FILE_ID: 'QB_GLOBAL_REGISTRY_FILE_ID',
    DRIVE_REGISTRY_FILE_ID: 'QB_DRIVE_REGISTRY_FILE_ID',
    COURSE_CATALOGUE_FILE_IDS: 'QB_COURSE_CATALOGUE_FILE_IDS',
    COURSE_FOLDER_IDS: 'QB_COURSE_FOLDER_IDS',
    PASSWORD_PEPPER: 'QB_PASSWORD_PEPPER',
    ADMIN_EMAILS: 'QB_ADMIN_EMAILS',
    CACHE_SECONDS: 'QB_REGISTRY_CACHE_SECONDS'
  })
});

function getPlatformConfig_() {
  var properties = PropertiesService.getScriptProperties();
  var cacheSeconds = Number(properties.getProperty(QB_CONFIG.PROPERTY_KEYS.CACHE_SECONDS) || QB_CONFIG.DEFAULT_CACHE_SECONDS);
  return {
    environment: properties.getProperty(QB_CONFIG.PROPERTY_KEYS.ENV) || QB_CONFIG.DEFAULT_ENV,
    spreadsheetId: properties.getProperty(QB_CONFIG.PROPERTY_KEYS.SPREADSHEET_ID) || '',
    registryFileId: properties.getProperty(QB_CONFIG.PROPERTY_KEYS.REGISTRY_FILE_ID) || '',
    driveRegistryFileId: properties.getProperty(QB_CONFIG.PROPERTY_KEYS.DRIVE_REGISTRY_FILE_ID) || '',
    courseCatalogueFileIds: parsePropertyJson_(properties.getProperty(QB_CONFIG.PROPERTY_KEYS.COURSE_CATALOGUE_FILE_IDS), {}),
    courseFolderIds: parsePropertyJson_(properties.getProperty(QB_CONFIG.PROPERTY_KEYS.COURSE_FOLDER_IDS), {}),
    passwordPepper: properties.getProperty(QB_CONFIG.PROPERTY_KEYS.PASSWORD_PEPPER) || '',
    adminEmails: parsePropertyJson_(properties.getProperty(QB_CONFIG.PROPERTY_KEYS.ADMIN_EMAILS), []),
    cacheSeconds: Math.max(30, Math.min(cacheSeconds, QB_CONFIG.MAX_CACHE_SECONDS))
  };
}

function parsePropertyJson_(value, fallback) {
  if (!value) return fallback;
  try { return JSON.parse(value); } catch (error) {
    throw createPlatformError_('CONFIGURATION_ERROR', 'A JSON Script Property is invalid.', 500);
  }
}
