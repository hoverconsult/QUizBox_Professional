# Universal QuizBox Platform Contracts v1

Status: `PROPOSED_STABLE`

This directory defines the implementation-neutral contracts used by every
QuizBox learning academy and Prompt OS learning track. It contains no frontend
or backend implementation.

## Contract set

- `UNIVERSAL_PLATFORM_SPECIFICATION.md` — platform boundaries and canonical
  hierarchy.
- `schemas/quizbox-content-manifest.schema.json` — machine-readable track and
  course manifest schema.
- `schemas/global-content-registry.schema.json` — machine-readable global
  discovery-registry schema.
- `registries/GLOBAL_CONTENT_REGISTRY.json` — platform discovery registry.
- `registries/GOOGLE_DRIVE_CONTENT_REGISTRY.json` — environment-neutral Drive
  publication registry.
- `APPS_SCRIPT_API_CONTRACT.md` — portable HTTP/JSON contract.
- `GOOGLE_SHEETS_DATA_CONTRACT.md` — logical and physical Sheet contract.
- `MIGRATION_AND_VALIDATION_REPORT.md` — source-package validation and required
  migrations.
- `validation/PACKAGE_VALIDATION_RESULTS.json` — machine-readable validation
  findings.
- `tests/Test-UniversalContracts.ps1` — contract and source integrity checks.

## Authority order

1. Canonical Prompt OS/source Markdown remains intellectual source truth.
2. This contract controls platform metadata and runtime interchange.
3. A normalized registry record does not rewrite or supersede source content.
4. Published Drive versions are immutable.
5. Authentication, payments, entitlements, grading, and authorization are
   platform services and never track-specific implementations.
