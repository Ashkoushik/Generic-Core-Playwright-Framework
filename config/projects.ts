// config/projects.ts
// Central registry of applications under test. Select one with APP=<key> (default: occ).
// Everything app-specific (URL, env files, tests, data, credentials, reports) is derived from the entry.

export const SUPPORTED_ENVS = ['qa', 'uat'] as const;
export type EnvName = (typeof SUPPORTED_ENVS)[number];

export interface ProjectConfig {
  /** Unique project name; exposed as PROJECT_NAME and used in report titles. */
  name: string;
  /** Spec directory, relative to repo root. Must be unique per project. */
  testDir: string;
  /** JSON test data root, relative to repo root. Lookup: <dir>/<env>/<file>, then <dir>/<file>. */
  testDataDir: string;
  /** Env files live at <envDir>/<env>.env (non-secret: BASE_URL, ALLOWED_HOSTS, ...). */
  envDir: string;
  /** Credential variables: <prefix>_<ENV>_USER and <prefix>_<ENV>_PASSWORD (e.g. BANKING_QA_USER). */
  credentialPrefix: string;
  /** Optional app-specific test id attribute. */
  testIdAttribute?: string;
}

export const PROJECTS: Record<string, ProjectConfig> = {
  occ: {
    name: 'occ',
    testDir: 'tests/occ',
    testDataDir: 'test-data/occ',
    envDir: 'config/environments/occ',
    credentialPrefix: 'OCC',
  },
  banking: {
    name: 'banking',
    testDir: 'tests/banking',
    testDataDir: 'test-data/banking',
    envDir: 'config/environments/banking',
    credentialPrefix: 'BANKING',
  },
  insurance: {
    name: 'insurance',
    testDir: 'tests/insurance',
    testDataDir: 'test-data/insurance',
    envDir: 'config/environments/insurance',
    credentialPrefix: 'INSURANCE',
  },
};

export const DEFAULT_APP = 'occ';

export function getProject(app: string): ProjectConfig {
  const project = PROJECTS[app.toLowerCase()];
  if (!project) {
    throw new Error(`Unknown APP "${app}". Registered projects: ${Object.keys(PROJECTS).join(', ')}.`);
  }
  return project;
}

export function parseEnv(env: string): EnvName {
  const value = env.toLowerCase();
  if (!(SUPPORTED_ENVS as readonly string[]).includes(value)) {
    throw new Error(`Unsupported ENV "${env}". Supported: ${SUPPORTED_ENVS.join(', ')}.`);
  }
  return value as EnvName;
}
