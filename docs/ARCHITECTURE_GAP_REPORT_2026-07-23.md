# QuizBox Multi-Track Architecture Gap Report

**Review date:** 2026-07-23  
**Scope:** Current workspace, CX Foundation Course System, QB-CX-00..13,
and `QB-BSGAI-001-production`  
**Review type:** Read-only repository architecture audit  
**Overall status:** Content packages exist; executable QuizBox platform is not
present in the audited repository.

## 1. Rating definitions

| Rating | Meaning |
|---|---|
| **EXISTING** | A design, contract, content asset, or configuration is present on disk. This does not prove runtime operation. |
| **WORKING** | Executable behavior is present and supported by a repeatable local or deployed test. |
| **PARTIAL** | Some required artifacts exist, but the feature or contract is incomplete or unverified. |
| **MISSING** | No implementation or configuration was found in the audited workspace. |
| **RECOMMENDED** | Minimal next action that preserves existing assets and closes the gap. |

## 2. Executive conclusion

The repository is a **content-and-architecture workspace**, not a working LMS
application repository. It contains:

- the agreed QuizBox multi-academy architecture specifications;
- a CX source corpus and draft learning-track package;
- a more extensive Board Secretariat & Governance learning-track package;
- architecture documents and one structural PowerShell test.

It contains no frontend source, Apps Script source, database workbook/schema
implementation, authentication implementation, payment service, entitlement
service, admin application, deployment manifest, or deployed-environment
configuration. Consequently, none of those runtime domains can be classified
as WORKING from repository evidence.

The strongest reusable components are the two content packages and the proposed
portable contracts. The CX package is internally consistent at catalogue level:
13 catalogue courses match 13 manifests. Its Foundation package has 10 draft
modules with public assessments and separated private answer keys. Intermediate
and Senior courses are manifests only and remain `CURATION_REQUIRED`.

## 3. Repository evidence baseline

| Evidence | Result |
|---|---|
| File types | 265 JSON, 144 Markdown, 1 PowerShell test |
| Frontend/runtime source | No JS, TS, JSX, TSX, HTML, CSS, or framework manifest |
| Apps Script source | No `.gs`, `appsscript.json`, or `.clasp.json` |
| Deployment source | No `.git`, `.github`, GitHub Pages config, CNAME, Firebase/Supabase config, Dockerfile, or `.openai/hosting.json` |
| Archives containing another application | None found |
| CX canonical source | 18 Markdown files; 230 `### Prompt` headings |
| CX learning package | 51 valid JSON files; 13 course manifests |
| CX Foundation | 10 modules, 10 lessons, 10 public assessments, 10 private answer-key files |
| Board Secretariat track | 10 course manifests and a proposed multi-track content contract |
| Public answer-key leakage scan | No obvious `correct_answer` or `answer_key` field outside private paths |

## 4. Architecture gap matrix

### 4.1 Frontend stack

**EXISTING**

- QB-CX-01 defines desired public, learner, and admin routes.
- `docs/ARCHITECTURE.md` describes a modular GitHub Pages PWA.

**WORKING**

- None evidenced.

**PARTIAL**

- Route and UX requirements exist only as specifications.

**MISSING**

- Framework selection, package manifest, application shell, router, design
  system, API client, auth store, service worker, tests, and build output.

**RECOMMENDED**

- Locate and audit the actual QuizBox frontend repository if it exists
  elsewhere. If this workspace is authoritative, select a lightweight static
  PWA stack only after the API contract is approved. Do not embed CX catalogue
  data into page components.

### 4.2 Backend architecture

**EXISTING**

- QB-CX-02 specifies modular Apps Script files and `/api/v1`.
- Architecture documents define Apps Script as the policy boundary.

**WORKING**

- None evidenced.

**PARTIAL**

- API and module responsibilities are documented, not implemented.

**MISSING**

- `doGet`, `doPost`, router, services, validation, response adapter, caching,
  locks, error handling, logging, health check, and backend tests.

**RECOMMENDED**

- First locate the purported existing backend referenced by the CX handoff. If
  absent, implement the agreed modules without creating a CX-specific backend.
  All handlers should resolve `academy_id`, `track_id`, and resource IDs from
  data rather than constants.

### 4.3 Authentication

**EXISTING**

- Proposed `Users` and `Sessions` tables, opaque token hashes, RBAC, expiry, and
  revocation requirements.

**WORKING**

- None evidenced.

**PARTIAL**

- Security requirements exist, but no identity provider or account lifecycle
  has been selected.

**MISSING**

- Registration, login, logout, password/identity mechanism, session storage,
  recovery, email verification, role resolution, and authorization tests.

**RECOMMENDED**

- Decide the identity model before implementation. Keep identity and role
  global to QuizBox; model academy/enterprise membership separately so a user
  can participate in multiple tracks.

### 4.4 Database and schema

**EXISTING**

- `docs/DATABASE_SCHEMA.md` proposes the core tables and includes
  `Academies`, `Courses.academy_id`, competencies, payments, entitlements,
  certificates, enterprise accounts, and audit logs.

**WORKING**

- None evidenced.

**PARTIAL**

- Logical schema exists, but no Google Sheet, headers, setup code, schema
  version, migrations, sample seed, or CRUD validation exists.

**MISSING**

- Physical table definitions, constraints enforcement, indexes/lookup strategy,
  backup/export jobs, and environment-specific workbook IDs.

**RECOMMENDED**

- Preserve the multi-academy logical model. Add an explicit `LearningTracks`
  table between academy and courses, or formally define academy and track as
  the same entity. The current content packages use `track_id`, while the
  proposed database primarily uses `academy_id`; this mismatch must be resolved
  before import.

### 4.5 Apps Script endpoints

**EXISTING**

- `docs/API_SPEC.md` proposes public, learner, assessment, payment-link,
  certificate, admin, and enterprise endpoints.
- The Board Secretariat package includes
  `APPS_SCRIPT_ROUTE_MAP.json`, explicitly marked as reference mappings rather
  than live endpoints.

**WORKING**

- None evidenced.

**PARTIAL**

- Versioning, envelope, authorization, pagination, and idempotency conventions
  are documented.

**MISSING**

- Deployed `/exec` URL, route implementation, transport/status behavior proof,
  CORS proof from GitHub Pages, request tests, and monitoring.

**RECOMMENDED**

- Treat every listed endpoint as proposed until staging tests prove otherwise.
  Use plural track-aware discovery routes, such as `/academies`,
  `/tracks?academyId=`, and `/courses?trackId=`.

### 4.6 Google Drive integration

**EXISTING**

- Drive folder conventions, versioned content rules, allowlisted roots, and
  server-only answer-key rules are specified.
- Local content packages match much of the intended manifest/module/lesson
  separation.

**WORKING**

- Local file separation works structurally; no Drive runtime is evidenced.

**PARTIAL**

- CX Foundation content exists locally. Intermediate/Senior content is not
  expanded. The CX package lacks deployed Drive IDs and immutable publication
  records.

**MISSING**

- Drive upload/publisher, allowlisted root configuration, manifest loader,
  sanitizer, cache, authorization checks, version resolution, and integration
  tests.

**RECOMMENDED**

- Use one allowlisted root per environment with track subfolders:
  `/quizbox-learning-tracks/{track_id}/`. Never create a single hard-coded
  `/quizbox-cx-academy/` runtime dependency. Preserve local canonical sources
  and publish generated, versioned copies.

### 4.7 Payment architecture

**EXISTING**

- Payment-link fields, access modes, trusted-host requirement, and Paystack,
  Selar, and Manual Invoice provider concepts are specified.
- Premium CX and Board Secretariat manifests carry `product_id`.

**WORKING**

- None evidenced.

**PARTIAL**

- Content correctly stores product references rather than checkout URLs or
  prices.

**MISSING**

- Payment Link Registry, provider configuration, checkout-start logging,
  callback verification, manual confirmation workflow, payment history, and
  tests.

**RECOMMENDED**

- Keep one platform-level product/payment-link registry. Products should point
  to any course or bundle through `product_type` and `product_id`; they must not
  assume the `QB-CX-*` prefix. A redirect must never create entitlement.

### 4.8 Course catalogue model

**EXISTING**

- CX: one track identity, 13 catalogue entries, 13 matching manifests, three
  role bundles, learning path, competency framework, and source map.
- Board Secretariat: a second track with 10 courses and six bundles.

**WORKING**

- Both JSON catalogues parse and the CX catalogue/manifests reconcile by ID.

**PARTIAL**

- No platform-wide academy/track discovery index combines both packages.
- CX catalogue entries are draft and omit several fields requested by
  QB-CX-04, including target roles, prerequisites, duration, learning outcomes,
  competencies, and source prompt IDs.
- CX and Board Secretariat packages use different casing and slightly different
  schema shapes.

**MISSING**

- Canonical schema version on the CX discovery object, global registry, import
  adapter, validation schema, images, publication workflow, and runtime API.

**RECOMMENDED**

- Adopt a versioned, track-neutral content schema based on
  `quizbox.learning_track.v1`. Register both `QB-CX` and `QB-BSGAI-001` in a
  global discovery index. Normalize level/status enums during import without
  rewriting canonical source packages.

### 4.9 Assessment model

**EXISTING**

- CX Foundation has 10 public assessments and 10 separated private answer-key
  files.
- Supported assessment types, grading thresholds, attempt policy, practical
  evidence, competency mapping, and pre/post assessment are specified.

**WORKING**

- Public/private key separation and JSON parsing are structurally verified.

**PARTIAL**

- Foundation assessments are two-item knowledge checks. Prompt Labs are marked
  `CURATION_REQUIRED`; exact source prompt binding is absent.
- No attempt persistence, grading engine, rubric processing, competency
  calculation, or moderation workflow exists.

**MISSING**

- Server-side grading, safe-question delivery, duplicate/tampering/concurrency
  controls, practical submission review, baseline/post distinction, and learner
  feedback API.

**RECOMMENDED**

- Retain private keys outside public deployment. Build one track-neutral
  assessment service keyed by `assessment_id`, `course_id`, competency IDs, and
  grading version.

### 4.10 Entitlement model

**EXISTING**

- `FREE`, manual activation, verified callback, enterprise, and voucher access
  modes are specified.
- Foundation/premium access metadata is present in both content tracks.

**WORKING**

- None evidenced.

**PARTIAL**

- Content packages express access intent but cannot enforce it.

**MISSING**

- Entitlement storage, grant/revoke/expiry logic, ownership checks, bundle
  expansion, enterprise grants, voucher redemption, and protected-content
  authorization.

**RECOMMENDED**

- Use a subject/product entitlement service independent of track. Resolve
  course access from product/course/bundle mappings on the server for every
  protected read.

### 4.11 Admin functionality

**EXISTING**

- Required admin routes, roles, forms, audit logging, course publishing,
  payment-link management, entitlement, certificate, enterprise, and analytics
  functions are specified.

**WORKING**

- None evidenced.

**PARTIAL**

- Requirements only.

**MISSING**

- Admin UI, RBAC enforcement, content publisher workflow, assessment reviewer,
  support role, tenant scoping, audit viewer, and operational tests.

**RECOMMENDED**

- Build admin functions against global academies/tracks and require explicit
  scope selection. Never default privileged operations to `QB-CX`.

### 4.12 Deployment configuration

**EXISTING**

- A proposed environment property list and deployment sequence exist in
  documentation.

**WORKING**

- None evidenced.

**PARTIAL**

- Conceptual development/staging/production separation and rollback guidance.

**MISSING**

- Git repository, CI, GitHub Pages configuration, Apps Script project/manifests,
  clasp configuration, Script Properties, Sheet IDs, Drive IDs, API URL, domain,
  CNAME, payment hosts, secrets, deployment IDs, backups, and monitoring.

**RECOMMENDED**

- Locate the live deployment repository/configuration before creating a second
  platform. If none exists, provision isolated staging first and record all
  resource identifiers outside source control.

## 5. CX-only architecture findings

### Finding MT-01 — CX handoff assumes an existing platform that is absent

**Rating:** MISSING  
**Severity:** High  
**Evidence:** `codex/CODEX_HANDOFF.md` directs integration into an “existing
QuizBox platform” and reuse of its Payment Link Registry, authentication,
entitlements, Drive root, and API. None of those implementations or
configurations exists in this workspace.

**Recommendation:** Locate the separate platform repository before
implementation. Do not build a parallel CX-only LMS based solely on the
handoff's assumption.

### Finding MT-02 — No global academy/track registry

**Rating:** PARTIAL  
**Severity:** High  
**Evidence:** CX metadata is held under root-level `track/`, while Board
Secretariat metadata is held inside `QB-BSGAI-001-production`. No master index
discovers both.

**Recommendation:** Add a track-neutral discovery registry or API adapter that
returns multiple academies/tracks. Do not make root `track/` synonymous with the
whole platform.

### Finding MT-03 — `academy_id` and `track_id` are not reconciled

**Rating:** PARTIAL  
**Severity:** High  
**Evidence:** The proposed database associates courses with `academy_id`; both
content packages primarily identify themselves with `track_id` and a textual
`academy_name`.

**Recommendation:** Define stable `academy_id` and `track_id` relationships
before schema setup and seed import.

### Finding MT-04 — CX-specific Drive path appears in the requirements

**Rating:** PARTIAL  
**Severity:** Medium  
**Evidence:** QB-CX-05 illustrates `/quizbox-cx-academy/`. If implemented
literally as the sole root, it would exclude other tracks. The Board Secretariat
package instead proposes `/quizbox-learning-tracks/QB-BSGAI-001/`.

**Recommendation:** Use an environment root with `{track_id}` subfolders and
allowlist roots/configuration rather than hard-coded CX paths.

### Finding MT-05 — CX package files are correctly CX-specific, but must not
become platform configuration

**Rating:** EXISTING  
**Severity:** Medium  
**Evidence:** `QB-CX`, `Customer Experience Academy`, CX competency IDs, bundle
IDs, and product IDs appear throughout the CX content package. This is valid
inside that package but unsafe if copied into global frontend/backend constants.

**Recommendation:** Import these as data. No global route, authorization,
payment, admin, certificate, or analytics component should default to `QB-CX`.

### Finding MT-06 — Package contracts are inconsistent across tracks

**Rating:** PARTIAL  
**Severity:** Medium  
**Evidence:** Board Secretariat includes
`schema_version: quizbox.learning_track.v1` and a discovery manifest. CX lacks
the equivalent discovery manifest/schema version; level and status casing also
differs.

**Recommendation:** Create a non-destructive normalization adapter and schema
validator. Preserve source packages; normalize at ingestion.

### Finding MT-07 — No CX-to-Ghana-CX runtime contamination found

**Rating:** EXISTING / ACCEPTABLE  
**Severity:** Low  
**Evidence:** No Ghana CX survey, scoring, ranking, or index implementation is
present. The architecture documents explicitly prohibit influence from QuizBox.

**Recommendation:** Preserve the separation. Do not add measurement/index
tables or routes to QuizBox.

## 6. Prioritized remediation roadmap

### Immediate: evidence and contract resolution

1. Locate the actual QuizBox frontend, Apps Script, Sheet, Drive, and deployment
   repository/configuration referenced by the handoff.
2. Confirm whether the audited workspace is content-only or is intended to
   become the application repository.
3. Approve a canonical academy/track/course relationship and one versioned
   content schema.
4. Register CX and Board Secretariat as separate tracks in a global discovery
   design.

### Next: preserve and integrate

1. Build or adapt a content importer rather than modifying canonical sources.
2. Add schema validation for both packages and normalize enum/casing differences.
3. Publish only approved Foundation content; keep CX Intermediate/Senior draft
   until exact source binding and controlled curation are complete.
4. Keep all answer keys in server-only storage.

### Runtime implementation, only after locating existing components

1. Reuse any verified frontend, Apps Script modules, authentication, payment
   registry, entitlement engine, and admin controls found elsewhere.
2. Implement only confirmed gaps, using track-neutral IDs and APIs.
3. Prove free enrollment, premium denial, safe content loading, server grading,
   and multi-track catalogue discovery in staging before production claims.

## 7. Final audit opinion

The agreed multi-track architecture is present as a sound direction, and two
separate content tracks provide useful evidence that QuizBox must be
multi-track. The runtime platform claimed by the CX handoff is not present in
the audited repository and therefore cannot be treated as existing or working.
The correct next step is repository/location reconciliation and contract
normalization—not rebuilding working components and not creating a CX-only
application.

---

Confidential Internal Audit Review — Generated with Audit Workflow Skill  
This output does not constitute external auditor opinion, legal advice, or
regulatory certification. All findings should be reviewed by qualified
professionals before formal action is taken.

Skill Author: Ransford Mensah
