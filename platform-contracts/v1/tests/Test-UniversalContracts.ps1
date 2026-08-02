$ErrorActionPreference = 'Stop'

$contractRoot = Split-Path -Parent $PSScriptRoot
$workspaceRoot = Split-Path -Parent (Split-Path -Parent $contractRoot)

$required = @(
  'README.md',
  'UNIVERSAL_PLATFORM_SPECIFICATION.md',
  'schemas/quizbox-content-manifest.schema.json',
  'schemas/global-content-registry.schema.json',
  'registries/GLOBAL_CONTENT_REGISTRY.json',
  'registries/GOOGLE_DRIVE_CONTENT_REGISTRY.json',
  'APPS_SCRIPT_API_CONTRACT.md',
  'GOOGLE_SHEETS_DATA_CONTRACT.md',
  'MIGRATION_AND_VALIDATION_REPORT.md',
  'validation/PACKAGE_VALIDATION_RESULTS.json'
)

foreach ($relative in $required) {
  $path = Join-Path $contractRoot $relative
  if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
    throw "Missing contract deliverable: $relative"
  }
}

$schema = Get-Content -Raw (Join-Path $contractRoot 'schemas/quizbox-content-manifest.schema.json') | ConvertFrom-Json
$registrySchema = Get-Content -Raw (Join-Path $contractRoot 'schemas/global-content-registry.schema.json') | ConvertFrom-Json
$globalRegistry = Get-Content -Raw (Join-Path $contractRoot 'registries/GLOBAL_CONTENT_REGISTRY.json') | ConvertFrom-Json
$driveRegistry = Get-Content -Raw (Join-Path $contractRoot 'registries/GOOGLE_DRIVE_CONTENT_REGISTRY.json') | ConvertFrom-Json
$validation = Get-Content -Raw (Join-Path $contractRoot 'validation/PACKAGE_VALIDATION_RESULTS.json') | ConvertFrom-Json

if ($schema.'$defs'.trackManifest.properties.schema_version.const -ne 'quizbox.content.v1') {
  throw 'Canonical schema version mismatch.'
}
if ($registrySchema.properties.schema_version.const -ne 'quizbox.content-registry.v1') {
  throw 'Registry schema version mismatch.'
}

$trackIds = @($globalRegistry.tracks.track_id)
if ($trackIds.Count -ne ($trackIds | Sort-Object -Unique).Count) {
  throw 'Duplicate track ID in global registry.'
}
foreach ($requiredTrack in @('QB-CX', 'QB-BSGAI-001')) {
  if ($requiredTrack -notin $trackIds) {
    throw "Missing registered track: $requiredTrack"
  }
}
if ($globalRegistry.invariants.default_track_id) {
  throw 'Global registry must not define a default track.'
}
if ($validation.overall_status -ne 'PASS_WITH_MIGRATIONS_REQUIRED') {
  throw 'Unexpected package validation status.'
}

$academyIds = @($globalRegistry.academies.academy_id)
foreach ($track in $globalRegistry.tracks) {
  if ($track.academy_id -notin $academyIds) {
    throw "Track $($track.track_id) references missing academy $($track.academy_id)."
  }
}

$driveTrackIds = @($driveRegistry.tracks.track_id)
foreach ($trackId in $trackIds) {
  if ($trackId -notin $driveTrackIds) {
    throw "Track missing from Drive registry: $trackId"
  }
}

$cxCatalogue = (Get-Content -Raw (Join-Path $workspaceRoot 'track/COURSE_CATALOGUE.json') | ConvertFrom-Json).courses
$cxManifests = @(Get-ChildItem (Join-Path $workspaceRoot 'foundation'), (Join-Path $workspaceRoot 'intermediate'), (Join-Path $workspaceRoot 'senior') -Recurse -Filter 'course_manifest.json' | ForEach-Object {
  Get-Content -Raw $_.FullName | ConvertFrom-Json
})
$bsgCatalogue = (Get-Content -Raw (Join-Path $workspaceRoot 'QB-BSGAI-001-production/COURSE_CATALOGUE.json') | ConvertFrom-Json).courses
$bsgManifests = @(Get-ChildItem (Join-Path $workspaceRoot 'QB-BSGAI-001-production/foundation'), (Join-Path $workspaceRoot 'QB-BSGAI-001-production/intermediate'), (Join-Path $workspaceRoot 'QB-BSGAI-001-production/senior') -Recurse -Filter 'course_manifest.json' | ForEach-Object {
  Get-Content -Raw $_.FullName | ConvertFrom-Json
})

foreach ($pair in @(
  @{Name='CX'; Catalogue=$cxCatalogue; Manifests=$cxManifests},
  @{Name='BSG'; Catalogue=$bsgCatalogue; Manifests=$bsgManifests}
)) {
  $catalogueIds = @($pair.Catalogue.course_id)
  $manifestIds = @($pair.Manifests.course_id)
  if ($catalogueIds.Count -ne ($catalogueIds | Sort-Object -Unique).Count) {
    throw "$($pair.Name) catalogue contains duplicate course IDs."
  }
  if (@($catalogueIds | Where-Object { $_ -notin $manifestIds }).Count -gt 0) {
    throw "$($pair.Name) catalogue contains courses without manifests."
  }
  if (@($manifestIds | Where-Object { $_ -notin $catalogueIds }).Count -gt 0) {
    throw "$($pair.Name) manifests contain courses outside the catalogue."
  }
}

$allCourseIds = @($cxCatalogue.course_id) + @($bsgCatalogue.course_id)
if ($allCourseIds.Count -ne ($allCourseIds | Sort-Object -Unique).Count) {
  throw 'Course ID collision detected across tracks.'
}

$publicFiles = Get-ChildItem (Join-Path $workspaceRoot 'track'), (Join-Path $workspaceRoot 'foundation'), (Join-Path $workspaceRoot 'intermediate'), (Join-Path $workspaceRoot 'senior') -Recurse -File |
  Where-Object { $_.FullName -notmatch '\\answer_keys\\' }
$leaks = @($publicFiles | Select-String -Pattern '"correct_answer"\s*:|"answer_key"\s*:' -List)
if ($leaks.Count -gt 0) {
  throw "Potential private answer key outside private paths: $($leaks.Path -join ', ')"
}

Write-Host "PASS: $($required.Count) universal contract deliverables present"
Write-Host "PASS: registered tracks = $($trackIds -join ', ')"
Write-Host "PASS: no default/single-track assumption in global registry"
Write-Host "PASS: CX catalogue/manifests = $($cxCatalogue.Count)/$($cxManifests.Count)"
Write-Host "PASS: BSG catalogue/manifests = $($bsgCatalogue.Count)/$($bsgManifests.Count)"
Write-Host "PASS: no cross-track course ID collision"
Write-Host "PASS: no obvious public answer-key leakage"
