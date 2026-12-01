# Playwright Automation Framework

Generic Playwright + TypeScript framework (Page Object Model, fixtures, JSON data, env-based config).

## Setup
```powershell
npm install
npx playwright install chromium
copy .env.example .env      # then set QA_USER and QA_USER_PASSWORD (never commit .env)
```

## Configuration
- `ENV=<name>` selects `config/environments/<name>.env` (default `qa`; `local` also provided).
- Precedence: process env / Azure variables > `.env` > environment file.
- `BASE_URL` must be local or listed in `ALLOWED_HOSTS` (non-production only), enforced by `support/env-guard.ts`.
- Headless by default; `HEADLESS=false` runs headed (also `npm run test:headed`). `LOG_LEVEL=debug|info|warn|error`.

## Run
| Goal | Command |
|---|---|
| All tests | `npm test` |
| Smoke / regression | `npm run test:smoke` / `npm run test:regression` |
| Chromium only | `npm run test:chromium` |
| Headed | `npm run test:headed` |
| Other environment | `$env:ENV="local"; npm test` |
| Discover only | `npm run test:list` |
| Type check | `npm run typecheck` |
| Open HTML report | `npm run report` |

## Structure
`tests/` specs · `pages/` page objects · `fixtures/` shared fixtures · `support/` reusable utils (logger, error handler, actions, assertions, data loader, env guard) · `test-data/` JSON · `config/environments/` env files.

Reuse in a new project: keep `support/`, `fixtures/` pattern and `config/`; replace `pages/`, `tests/`, `test-data/` and the env files.

## Evidence and reports
Screenshot, trace and video are kept on failure (`test-results/`). Reports: `playwright-report/` (HTML), `test-results/junit.xml`, `test-results/results.json`. CI: 1 retry, 2 workers.

## Browsers
Only Chromium is enabled. To add Firefox or WebKit, install it (`npx playwright install firefox`) and add its project in `playwright.config.ts`.

## Azure DevOps
`azure-pipelines.yml` takes `suite` (smoke/regression/all) and `environment` parameters, reads secrets from a variable group named `playwright-secrets`, and publishes JUnit results plus report artifacts.
