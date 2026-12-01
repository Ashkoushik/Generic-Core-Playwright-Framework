// support/logger.ts
// Centralized logger: console + reports/logs/framework.log. LOG_LEVEL=debug|info|warn|error (default info).
// Never pass secrets; use mask() from env-guard for anything sensitive.
import fs from 'fs';
import path from 'path';

type Level = 'debug' | 'info' | 'warn' | 'error';
const ORDER: Record<Level, number> = { debug: 0, info: 1, warn: 2, error: 3 };

const logFile = path.resolve(__dirname, '..', 'reports', 'logs', 'framework.log');
let dirReady = false;

function write(level: Level, scope: string, message: string): void {
  const min = (process.env.LOG_LEVEL as Level) in ORDER ? (process.env.LOG_LEVEL as Level) : 'info';
  if (ORDER[level] < ORDER[min]) return;
  const line = `${new Date().toISOString()} [${level.toUpperCase()}] [${scope}] ${message}`;
  (level === 'error' ? console.error : console.log)(line);
  try {
    if (!dirReady) {
      fs.mkdirSync(path.dirname(logFile), { recursive: true });
      dirReady = true;
    }
    fs.appendFileSync(logFile, line + '\n');
  } catch {
    // logging must never fail a test
  }
}

export class Logger {
  constructor(private readonly scope = 'framework') {}
  debug = (m: string) => write('debug', this.scope, m);
  info = (m: string) => write('info', this.scope, m);
  warn = (m: string) => write('warn', this.scope, m);
  error = (m: string) => write('error', this.scope, m);
  child = (scope: string) => new Logger(`${this.scope}:${scope}`);
}

export const logger = new Logger();
