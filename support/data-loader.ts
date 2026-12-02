// support/data-loader.ts
// Typed JSON test data. Looks for <project testDataDir>/<ENV>/<file> first, then <project testDataDir>/<file>.
// Keep secrets out of JSON: reference env var names instead (e.g. "passwordEnv": "QA_USER_PASSWORD").
import fs from 'fs';
import path from 'path';
import { ENV_NAME, PROJECT } from './env';

const dataRoot = path.resolve(__dirname, '..', PROJECT.testDataDir);

export function loadData<T>(file: string): T {
  const candidates = [path.join(dataRoot, ENV_NAME, file), path.join(dataRoot, file)];
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error(`Test data not found: ${file} (looked in ${candidates.join(', ')})`);
  return JSON.parse(fs.readFileSync(found, 'utf-8')) as T;
}
