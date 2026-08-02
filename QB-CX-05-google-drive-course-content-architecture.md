# QB-CX-05 — Google Drive Course Content Architecture

## Goal
Store versioned course content in Drive while Apps Script exposes only approved/sanitized learner content.

## Folder model
/quizbox-cx-academy/
  MASTER_COURSE_INDEX.json
  COURSE_SOURCE_MAP.json
  /course-id/
    course_manifest.json
    competencies.json
    modules.json
    resources.json
    /modules/module-01/
      lesson-01.md
      lesson-02.md
      prompt-lab.json
      assessment_public.json
    /answer_keys/
      assessment_private.json

## Manifest minimum
course_id, version, status, title, level, target_roles, prerequisites, duration, competencies, module index, published_at, supersedes_version.

## Rules
- Apps Script uses allowlisted root folder IDs from config.
- Never accept arbitrary Drive file/folder IDs from unauthenticated clients.
- Publish only status=published.
- Answer keys are backend-only.
- Sanitize rendered Markdown/HTML.
- Cache content by course_id+version.
- Keep immutable published versions; create new version for material changes.
- Maintain source mapping to original book chapter/prompt IDs.

## Agent task
Implement Content.gs functions to list published courses, read manifests, fetch authorized lesson content and fetch private assessment keys only inside grading functions. Add validation, caching, error handling and tests.
