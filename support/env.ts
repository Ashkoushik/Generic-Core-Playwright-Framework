// support/env.ts
// Loads per-application environment config. Import this before reading process.env.
// Select with APP=<project> (default occ) and ENV=qa|uat (default qa).
// Precedence: real process env (CI/Azure, shell BASE_URL override) > config/environments/<APP>/<ENV>.env > .env
// (the app env file outranks .env so a stray BASE_URL in .env cannot point one app at another's URL).
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { DEFAULT_APP, getProject, parseEnv } from '../config/projects';

export const APP_NAME = (process.env.APP ?? DEFAULT_APP).toLowerCase();
export const ENV_NAME = parseEnv(process.env.ENV ?? 'qa');
export const PROJECT = getProject(APP_NAME);

const root = path.resolve(__dirname, '..');
const envFile = path.join(root, PROJECT.envDir, `${ENV_NAME}.env`);

if (!fs.existsSync(envFile)) {
  throw new Error(`No config for APP "${APP_NAME}" / ENV "${ENV_NAME}": ${envFile} not found.`);
}

// dotenv never overrides existing vars, so load highest precedence first.
dotenv.config({ path: envFile, quiet: true });
dotenv.config({ path: path.join(root, '.env'), quiet: true });

process.env.APP = APP_NAME;
process.env.ENV = ENV_NAME;
process.env.PROJECT_NAME = PROJECT.name;
