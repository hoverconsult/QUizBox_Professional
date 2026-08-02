# Universal QuizBox Platform Specification

Contract ID: `quizbox.platform.v1`  
Content schema: `quizbox.content.v1`  
Status: `PROPOSED_STABLE`

## 1. Objective

Provide one portable, multi-academy and multi-track contract for CX, Board
Secretariat & Governance, and every future Prompt OS learning track. The
contract is independent of GitHub Pages, Apps Script, Google Sheets, and Google
Drive internals even though those technologies are the initial adapters.

## 2. Canonical hierarchy

```mermaid
erDiagram
  ACADEMY ||--o{ TRACK : contains
  TRACK ||--o{ COURSE : publishes
  TRACK ||--o{ COMPETENCY : defines
  TRACK ||--o{ BUNDLE : offers
  BUNDLE ||--o{ BUNDLE_COURSE : contains
  COURSE ||--o{ BUNDLE_COURSE : included
  COURSE ||--o{ MODULE : contains
  COURSE ||--o{ COURSE_COMPETENCY : maps
  COMPETENCY ||--o{ COURSE_COMPETENCY : evidenced
  MODULE ||--o{ LESSON : contains
  MODULE ||--o{ ASSESSMENT : checks
  COURSE ||--o{ ASSESSMENT : certifies
  COURSE ||--o{ CONTENT_VERSION : publishes
```

### Entity meanings

- **Academy:** market-facing professional discipline grouping. Stable ID;
  never inferred from a folder name.
- **Track:** a versioned learning pathway derived from a defined source corpus.
  An academy may contain multiple tracks.
- **Course:** independently enrollable learning product.
- **Module:** ordered instructional unit within one course version.
- **Lesson:** smallest independently addressable content unit.
- **Competency:** track-owned capability definition with framework version.
- **Bundle:** commercial/role grouping that references courses; it does not
  duplicate them.
- **Assessment:** versioned evidence instrument. Public questions and private
  grading keys are separate resources.
- **Content version:** immutable published snapshot of a track/course.

## 3. Identifier rules

- IDs are opaque, immutable, globally unique strings.
- Canonical prefixes are recommended, not parsed for authorization:
  `ACAD-*`, `QB-*-TRACK-*`, course IDs, `MOD-*`, `LES-*`, `ASM-*`.
- Existing IDs `QB-CX` and `QB-BSGAI-001` are retained as track IDs.
- Slugs are mutable display/routing aids and never primary keys.
- All foreign references use IDs, never titles or folder paths.

## 4. Required canonical enums

| Field | Values |
|---|---|
| level | `FOUNDATION`, `INTERMEDIATE`, `SENIOR`, `SPECIALIST` |
| lifecycle_status | `DRAFT`, `CURATION_REQUIRED`, `REVIEW`, `PUBLISHED`, `RETIRED`, `ARCHIVED` |
| access_type | `FREE`, `PREMIUM`, `ENTERPRISE`, `INVITE_ONLY` |
| visibility | `PUBLIC`, `AUTHENTICATED`, `ENTITLED`, `SERVER_ONLY` |
| resource_kind | `MANIFEST`, `MODULE_INDEX`, `LESSON_MARKDOWN`, `PROMPT_LAB`, `ASSESSMENT_PUBLIC`, `ASSESSMENT_PRIVATE`, `RESOURCE` |

Source adapters normalize case and legacy statuses. They must not silently
promote `DRAFT`, `CURATION_REQUIRED`, or missing status to `PUBLISHED`.

## 5. Canonical content package

```text
/tracks/{track_id}/
  track.manifest.json
  course-catalogue.json
  competency-framework.json
  role-bundles.json
  learning-path.json
  source-map.json
  /courses/{course_id}/{version}/
    course.manifest.json
    modules.json
    resources.json
    /modules/{module_id}/
      lesson-{lesson_id}.md
      prompt-lab.json
      assessment-public.json
    /private/assessments/
      assessment-private.json
```

The physical source package may retain its current layout. The Drive publisher
maps it into this canonical registry shape.

## 6. Canonical manifest rules

Every track manifest requires:

- `schema_version`, `track_id`, `academy_id`, `slug`, `name`, `description`;
- source ownership/provenance and `source_version`;
- lifecycle status and available levels;
- course, competency, bundle, and learning-path resource references;
- default locale and timestamps.

Every course manifest requires:

- `schema_version`, `course_id`, `track_id`, `slug`, `title`, `level`;
- `lifecycle_status`, `access_type`, version, duration;
- target roles, prerequisites, outcomes, competency references;
- module references, assessment model, completion requirements;
- source chapter/prompt references and publication timestamps.

Unknown extension fields belong under `extensions`, namespaced by producer.

## 7. Multi-track invariants

1. Catalogue, content, payment, entitlement, assessment, certificate, admin,
   and analytics APIs accept IDs; no service defaults to `QB-CX`.
2. A user may enroll across academies and tracks.
3. Products may reference any course or bundle.
4. Entitlements are platform records, not embedded in content.
5. Private keys never enter a public registry or frontend artifact.
6. Each Drive resource is resolved from a registry entry beneath an allowlisted
   environment root.
7. Ghana CX measurement, survey, ranking, and index logic is outside QuizBox.

## 8. Versioning and compatibility

- Additive optional fields are backward compatible within v1.
- Removing/renaming fields, changing meaning, or narrowing enums requires v2.
- `schema_version` uses `quizbox.content.v1`.
- `content_version` uses semantic versioning.
- Published content is immutable; material edits create a new version.
- Registries use optimistic `registry_version` increments and checksums.

## 9. Publication gates

A course may become `PUBLISHED` only when:

- its manifest validates;
- every required module/lesson resource exists and has a checksum;
- source mapping is complete or explicitly approved as original curriculum;
- private assessment keys are stored in a server-only location;
- assessment and completion rules validate;
- required access product exists for paid content;
- no critical validation or security finding remains.

