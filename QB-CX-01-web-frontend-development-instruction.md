# QB-CX-01 — Web Frontend Development Instruction

## Agent instruction
Act as a senior frontend/PWA engineer and LMS UX architect. Audit the existing repository first. Preserve working code.

## Public routes
Home; Academies; CX Academy; Courses; Course Detail; Role-Based Bundles; How It Works; Free Resources; About; Login/Register.

## Learner routes
Dashboard; My Courses; Course Player; Lesson Reader; Prompt Lab; Assessments; Results; Competency Map; Certificates; Profile.

## Admin routes
Dashboard; Courses; Modules; Lessons; Prompts; Question Bank; Assessments; Users; Enrollments; Payment Links; Entitlements; Certificates; Enterprise; Analytics.

## Data-driven rule
Never hard-code catalogue records into pages. Fetch academies, courses, bundles, descriptions, images, access type, status, payment-link metadata and modules from API.

## Course player
Show: course/module navigation, objectives, lesson, use case, scenario, relevant prompt, Prompt Lab, knowledge check, practical exercise, progress, next lesson.

## UX
Mobile-first, responsive, accessible contrast, large tap targets, readable typography, low animation, skeleton/loading states, clear empty/error states. Cache safe public catalogue data where useful.

## API client
Centralize API base URL, request handling, auth/session handling, retries, errors and response normalization. No direct scattered fetch calls.

## Security
Never trust client roles, entitlement, score or payment status. Never ship answer keys or secrets.

## Deliverables
- route/component map
- reusable design system
- API client
- auth guards
- entitlement guards
- catalogue
- learner dashboard
- course player
- assessment UI
- admin shell
- tests
- README

Stop after each logical phase, test, document changes, then continue.
