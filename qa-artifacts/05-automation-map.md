# Automation Map: Sample Login and Navigation (saucedemo, qa)

Metadata: Feature sample-login-navigation · Date 2026-12-01 · Version v1 · Status DRAFT
TC-IDs are placeholders created for the sample specs, not from an approved test-case set; REQ-IDs are UNKNOWN.

| TC-ID | REQ-IDs | Spec file | Page objects | Tags | Execution status | Notes |
|---|---|---|---|---|---|---|
| TC-001 | UNKNOWN | tests/auth/login.spec.ts | LoginPage, HomePage | @smoke, @regression | PASSED (Chromium headless, 2026-12-01) | |
| TC-002 | UNKNOWN | tests/auth/login.spec.ts | LoginPage | @smoke, @regression | PASSED (Chromium headless, 2026-12-01) | |
| TC-003 | UNKNOWN | tests/auth/login.spec.ts | LoginPage | @regression | PASSED (Chromium headless, 2026-12-01) | |
| TC-004 | UNKNOWN | tests/navigation/navigation.spec.ts | HomePage | @smoke, @regression | PASSED (Chromium headless, 2026-12-01) | |
| TC-005 | UNKNOWN | tests/navigation/navigation.spec.ts | HomePage | @regression | PASSED (Chromium headless, 2026-12-01) | |
| TC-006 | UNKNOWN | tests/navigation/navigation.spec.ts | HomePage, LoginPage | @smoke, @regression | PASSED (Chromium headless, 2026-12-01) | |

## Locator TODOs
None. Locators were checked against the live demo site; `data-test` is configured as the test-id attribute.

## Not automated
None.

## Static checks
| Check | Command | Result |
|---|---|---|
| Type check | `npx tsc --noEmit` | Pass |
| Test discovery | `npx playwright test --list` | 6 tests, Chromium |
