# Unresolved Risk Log

| ID | Severity | Risk | Required resolution |
|---|---|---|---|
| R-001 | Critical | Licensed CX Prompt OS source is absent | Supply source and license/provenance evidence before CX seed or course claims |
| R-002 | Critical | No application/backend exists yet | Implement and test QB-CX-12 phases; do not claim a working LMS |
| R-003 | High | Authentication mechanism is not selected | Choose identity flow and threat-model it before account implementation |
| R-004 | High | Apps Script CORS/response-status limitations need a deployed proof | Build a staging spike and validate from the GitHub Pages origin |
| R-005 | High | Payment provider callback details and credentials are absent | Keep manual activation only until verified integration is implemented |
| R-006 | High | Content sanitizer/library strategy is undecided | Select a compatible allowlist sanitizer and add XSS fixtures |
| R-007 | High | Ghana privacy/legal review is unperformed | Obtain review before production personal-data collection |
| R-008 | Medium | Board Secretariat package has sparse catalogue fields | Validate source mapping before platform import; preserve source package |
| R-009 | Medium | No Git repository or CI exists | Initialize version control and automated contract/security tests |
| R-010 | Medium | No production domain, origin, Sheet, Drive, or Apps Script IDs exist | Provision environment-specific resources |

