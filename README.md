# Playwright Automation Framework

Generic Playwright + TypeScript framework (Page Object Model, fixtures, JSON data, env-based config).

## Setup
```powershell
npm install
npx playwright install chromium
copy .env.example .env      # then set QA_USER and QA_USER_PASSWORD (never commit .env)
```

## Configuration
- Applications are registered in `config/projects.ts` (`occ`, `banking`, `insurance`). `APP=<name>` selects one (default `occ`); `ENV=qa|uat` selects the environment (default `qa`).
- `config/environments/<APP>/<ENV>.env` supplies `BASE_URL` and `ALLOWED_HOSTS`. `PROJECT_NAME` is set automatically from the project.
- Precedence: process env / Azure variables (incl. a shell `BASE_URL` override) > environment file > `.env`.
- Credentials: `<APP>_<ENV>_USER` / `<APP>_<ENV>_PASSWORD` in `.env` (e.g. `BANKING_QA_USER`); `QA_USER` / `QA_USER_PASSWORD` still work for `occ` only.
- Per app: `tests/<app>/`, `test-data/<app>/`, `pages/<app>/`, `fixtures/<app>.fixture.ts`. To add an app, add a `config/projects.ts` entry plus these folders and env files.
- `BASE_URL` must be local or listed in `ALLOWED_HOSTS` (non-production only), enforced by `support/env-guard.ts`.
- Headless by default; `HEADLESS=false` runs headed (also `npm run test:headed`). `LOG_LEVEL=debug|info|warn|error`.

## Run
| Goal | Command |
|---|---|
| All tests | `npm test` |
| Smoke / regression | `npm run test:smoke` / `npm run test:regression` |
| Chromium only | `npm run test:chromium` |
| Headed | `npm run test:headed` |
| Other app / environment | `$env:APP="banking"; $env:ENV="uat"; npm test` |
| Discover only | `npm run test:list` |
| Type check | `npm run typecheck` |
| Open HTML report | `npm run report` |

## Structure
`tests/` specs · `pages/` page objects · `fixtures/` shared fixtures · `support/` reusable utils (logger, error handler, actions, assertions, data loader, env guard) · `test-data/` JSON · `config/environments/` env files.

Reuse in a new project: keep `support/`, `fixtures/` pattern and `config/`; replace `pages/`, `tests/`, `test-data/` and the env files.

## Evidence and reports
Screenshot, trace and video are kept on failure (`test-results/`). Results and reports are separate per app and environment: `playwright-report/<app>/<env>/` (HTML), `test-results/<app>/<env>/` (junit.xml, results.json, artifacts). CI: 1 retry, 2 workers.

## Browsers
Only Chromium is enabled. To add Firefox or WebKit, install it (`npx playwright install firefox`) and add its project in `playwright.config.ts`.

## Azure DevOps
`azure-pipelines.yml` takes `suite` (smoke/regression/all), `app` and `environment` parameters, reads secrets from a variable group named `playwright-secrets`, and publishes JUnit results plus report artifacts.
