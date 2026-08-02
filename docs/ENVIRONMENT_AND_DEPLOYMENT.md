# Environment, Configuration, and Deployment

## Environments

Use separate Apps Script projects, spreadsheets, Drive roots, and credentials
for `development`, `staging`, and `production`. Never point a test deployment
at production Sheets or Drive.

## Script Properties

| Property | Purpose |
|---|---|
| `QB_ENV` | development, staging, or production |
| `QB_SPREADSHEET_ID` | Structured-data workbook |
| `QB_CONTENT_ROOT_IDS` | JSON array of allowlisted Drive folder IDs |
| `QB_ALLOWED_ORIGINS` | JSON array of exact frontend origins |
| `QB_PAYMENT_HOSTS` | JSON array of trusted HTTPS checkout hosts |
| `QB_SESSION_PEPPER` | High-entropy secret used when hashing sessions |
| `QB_CONTENT_CACHE_SECONDS` | Safe public metadata cache TTL |

Do not commit real IDs, tokens, private keys, answer keys, or secrets. Frontend
configuration contains only the public API URL, environment label, and optional
build version.

## Deployment sequence

1. Initialize Git and protect the production branch.
2. Create environment-specific Sheet and Drive root with least-privilege access.
3. Create the Apps Script project and copy modular `.gs` files only after the
   Phase 2 implementation gate.
4. Set Script Properties, run idempotent setup, and inspect created headers.
5. Seed only source-verified, licensed curriculum. Do not fabricate CX records.
6. Run backend contract, authorization, answer-key leakage, concurrency, and
   tampering tests.
7. Deploy the Apps Script web app to staging and record its `/exec` URL.
8. Configure the PWA staging API URL and deploy GitHub Pages.
9. Test a free-course critical path on a low-end/mobile profile.
10. Test premium denial, checkout redirect without entitlement, manual or
    verified activation, grading, and admin audit events.
11. Promote immutable, tested versions to production and retain rollback IDs.

## Rollback

Redeploy the prior Apps Script deployment and prior GitHub Pages artifact.
Restore Sheets only from a timestamped backup when data correction cannot be
performed additively. Published Drive content is immutable, so rollback selects
the prior content version rather than overwriting files.

