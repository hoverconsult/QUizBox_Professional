# Package Migration and Validation Report

Validation date: 2026-07-24  
Target schema: `quizbox.content.v1`  
Method: source packages were read and validated without modification.

## 1. Summary

| Package | Source integrity | Catalogue integrity | Raw canonical conformance | Migration |
|---|---|---|---|---|
| Customer Experience `QB-CX` | PASS | PASS: 13 catalogue records = 13 manifests | FAIL | Required |
| Board Secretariat `QB-BSGAI-001` | PASS | PASS: 10 catalogue records = 10 manifests | FAIL | Required |

Raw conformance failure is expected because the canonical contract is newer
than both packages. It is not content corruption. Both packages are accepted as
legacy sources through explicit normalization profiles.

## 2. Validation evidence

### Customer Experience

- 18 canonical Markdown files.
- 230 `### Prompt` headings.
- 51 JSON files across track/Foundation/Intermediate/Senior; all parse.
- 13 unique course IDs and 13 matching manifests.
- 10 Foundation modules, lessons, public assessments, and private answer keys.
- No obvious public `correct_answer`/`answer_key` leakage.
- Intermediate and Senior manifests are explicitly `CURATION_REQUIRED`.

### Board Secretariat & Governance

- 214 JSON files in the production package; all parse.
- 10 unique catalogue courses and 10 matching course manifests.
- 84 lesson Markdown files.
- 13 private-key files under private paths.
- Track discovery already declares `quizbox.learning_track.v1`.
- No course-ID collision with the CX package.

## 3. Normalization profiles

### `CX_V0_1_TO_QB_V1`

| Legacy source | Canonical result |
|---|---|
| `track_id: QB-CX` | retained |
| textual `academy_name` | registry resolves to `academy_id: ACAD-CX` |
| lowercase levels | uppercase canonical enum |
| `status: draft` | `lifecycle_status: DRAFT` |
| `status: CURATION_REQUIRED` | retained as canonical |
| `version` | `content_version`; absent values require assigned draft version |
| `estimated_duration_hours` | integer `estimated_duration_minutes` |
| root `track/` metadata | normalized track manifest/resource references |
| Foundation directory `cx-ai-foundations` | course resolved by manifest ID, never folder name |

### `BSGAI_V1_TO_QB_V1`

| Legacy source | Canonical result |
|---|---|
| `track_id: QB-BSGAI-001` | retained |
| textual `academy_name` | registry resolves to `academy_id: ACAD-BSG` |
| uppercase levels | retained |
| missing course status | `DRAFT` until publisher approval; never inferred `PUBLISHED` |
| missing course version | assigned controlled draft content version |
| free-text `estimated_duration` | curated integer minutes |
| `course_slug` | canonical `slug` |
| `competencies` | canonical `competency_ids` after ID validation |
| `source_chapters` + `source_prompt_ids` | canonical `source_references` |
| `recommended_next_course` | namespaced extension or learning-path relation |

## 4. Required migrations

### MIG-001 — Introduce academy IDs

**Applies to:** both packages  
**Priority:** Blocking  
Create `ACAD-CX` and `ACAD-BSG`; associate each track explicitly. Do not use
academy names as keys.

### MIG-002 — Create canonical track manifests

**Applies to:** both packages  
**Priority:** Blocking  
Generate normalized `track.manifest.json` views containing schema version,
academy ID, description, locale, source ownership/license metadata, timestamps,
and resource references. Preserve original identity files.

### MIG-003 — Normalize course lifecycle and versions

**Applies to:** both packages  
**Priority:** Blocking  
Every course needs `lifecycle_status` and semantic `content_version`. Missing
status/version must become draft migration values and require publisher review.

### MIG-004 — Complete canonical course fields

**Applies to:** CX (all, especially 12 premium manifests); BSG (selected fields)  
**Priority:** Blocking for publication  
Supply slugs, integer duration, target roles, prerequisites, outcomes,
competency IDs, ordered modules, assessment model, completion rules, source
references, and timestamps.

### MIG-005 — Complete CX source binding

**Applies to:** CX  
**Priority:** Blocking for course publication  
Foundation Prompt Labs and all Intermediate/Senior courses require exact
source prompt-to-lesson binding. Do not treat chapter-level mapping as complete.

### MIG-006 — Normalize package layouts through the Drive registry

**Applies to:** both packages  
**Priority:** Required before Drive publication  
Map current folders to `tracks/{track_id}/courses/{course_id}/{version}` without
moving or rewriting canonical source files.

### MIG-007 — Unify private assessment resource records

**Applies to:** both packages  
**Priority:** Security blocking  
Register private keys as `SERVER_ONLY` content resources. CX uses per-module
`answer_keys/Mxx.json`; BSG uses course and library answer-key patterns. The
publisher must support both source patterns but expose neither.

### MIG-008 — Normalize enums and schema versions

**Applies to:** both packages  
**Priority:** Required  
Normalize level/status casing and adopt `quizbox.content.v1` in generated views.

### MIG-009 — Add global discovery

**Applies to:** platform  
**Priority:** Blocking for multi-track catalogue  
Use `GLOBAL_CONTENT_REGISTRY.json`. No API or UI may treat root `track/` or
`QB-CX` as the global catalogue.

### MIG-010 — Bind environment Drive resources

**Applies to:** platform  
**Priority:** Deployment blocking  
Provision allowlisted development/staging/production roots, publish versioned
resources, calculate SHA-256 checksums, and populate resource records. Current
Drive registry entries intentionally have null folder IDs.

## 5. Non-migrations

- Do not rename or rewrite canonical source Markdown.
- Do not relabel Board Secretariat content as CX.
- Do not move answer keys into public package paths.
- Do not hard-code course records, prices, or Drive IDs in a frontend/backend.
- Do not add Ghana CX measurement, ranking, survey, or index data.

## 6. Acceptance after migration

Each normalized track and course manifest validates against the JSON Schema;
registry references resolve; IDs are unique; every published resource has a
checksum; private keys are server-only; paid products resolve in the
platform-level registry; and both tracks are independently discoverable.

