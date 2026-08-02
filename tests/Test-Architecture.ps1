$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$required = @(
  'docs/REPOSITORY_AUDIT.md',
  'docs/ARCHITECTURE.md',
  'docs/DATABASE_SCHEMA.md',
  'docs/API_SPEC.md',
  'docs/ENVIRONMENT_AND_DEPLOYMENT.md',
  'docs/SECURITY.md',
  'docs/UNRESOLVED_RISKS.md',
  'CHANGELOG.md'
)

foreach ($relative in $required) {
  $path = Join-Path $root $relative
  if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
    throw "Missing required deliverable: $relative"
  }
}

$jsonFiles = Get-ChildItem -LiteralPath (Join-Path $root 'QB-BSGAI-001-production') -Recurse -Filter '*.json'
foreach ($file in $jsonFiles) {
  Get-Content -Raw -LiteralPath $file.FullName | ConvertFrom-Json | Out-Null
}

$api = Get-Content -Raw -LiteralPath (Join-Path $root 'docs/API_SPEC.md')
if ($api -notmatch '/api/v1' -or $api -notmatch '"ok":true' -or $api -notmatch 'Idempotency-Key') {
  throw 'API contract is missing required version, envelope, or idempotency rule.'
}

$schema = Get-Content -Raw -LiteralPath (Join-Path $root 'docs/DATABASE_SCHEMA.md')
$forbiddenDomains = @('GhanaCXSurvey', 'GhanaCXRanking', 'GhanaCXScore')
foreach ($domain in $forbiddenDomains) {
  if ($schema -match [regex]::Escape($domain)) {
    throw "Forbidden Ghana CX measurement domain found: $domain"
  }
}

$publicCandidates = Get-ChildItem -LiteralPath $root -Recurse -File |
  Where-Object {
    $_.FullName -notmatch '\\answer_keys\\' -and
    $_.Name -notmatch 'assessment_private\.json'
  }
$leaks = $publicCandidates | Select-String -Pattern '"correct_answer"\s*:' -List
if ($leaks) {
  throw "Potential private answer-key material outside private paths: $($leaks.Path -join ', ')"
}

Write-Host "PASS: $($required.Count) deliverables present"
Write-Host "PASS: $($jsonFiles.Count) curriculum JSON files parse"
Write-Host 'PASS: API version/envelope/idempotency requirements present'
Write-Host 'PASS: Ghana CX measurement domains absent from QuizBox schema'
Write-Host 'PASS: no obvious correct_answer field outside private-key paths'
