// support/env.ts
// Loads environment config. Precedence: real process env (CI/Azure variables) > .env > config/environments/<ENV>.env
// Select an environment with ENV=<name> (default: qa). Import this before reading process.env.
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

export const ENV_NAME = process.env.ENV ?? 'qa';

const root = path.resolve(__dirname, '..');
const envFile = path.join(root, 'config', 'environments', `${ENV_NAME}.env`);

if (!fs.existsSync(envFile)) {
  throw new Error(`Unknown ENV "${ENV_NAME}": ${envFile} not found.`);
}

// dotenv never overrides existing vars, so load highest precedence first.
dotenv.config({ path: path.join(root, '.env'), quiet: true });
dotenv.config({ path: envFile, quiet: true });
