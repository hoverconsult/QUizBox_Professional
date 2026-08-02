# GitHub Deployment Structure

Repository: `hoverconsult/QUizBox_Professional`

## Branches

- `main` contains the complete QuizBox Professional source package:
  - platform contracts
  - Apps Script backend
  - frontend PWA source
  - CX learning track package
  - Board Secretariat learning track package
  - documentation and tests

- `gh-pages` contains the deployable static frontend only. Its root `index.html`
  is copied from `quizbox-mvp/frontend/index.html` and should be selected as the
  GitHub Pages branch.

## GitHub Pages

Configure GitHub Pages with:

- Source: `Deploy from a branch`
- Branch: `gh-pages`
- Folder: `/ (root)`

The frontend still requires the correct Apps Script `/exec` API URL in
`frontend/assets/js/runtime-config.js` before production use.

