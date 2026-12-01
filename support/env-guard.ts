// support/env-guard.ts
// Refuses to run against hosts that are not local or explicitly allow-listed.
// Supports the "never touch production" rule. Do not bypass; add hosts to ALLOWED_HOSTS
// only after confirming they are NON-production.

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and set it.`);
  }
  return value;
}

export function assertSafeTarget(rawUrl: string | undefined, label = 'BASE_URL'): string {
  if (!rawUrl) {
    throw new Error(`${label} is not set. Copy .env.example to .env and set a NON-production URL.`);
  }
  let host: string;
  try {
    host = new URL(rawUrl).hostname.toLowerCase();
  } catch {
    throw new Error(`${label} is not a valid URL.`);
  }
  const allowed = (process.env.ALLOWED_HOSTS ?? '')
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  const isLocal = LOCAL_HOSTS.has(host) || host.endsWith('.localhost');
  if (!isLocal && !allowed.includes(host)) {
    throw new Error(
      `Blocked: host "${host}" is not local and not in ALLOWED_HOSTS. ` +
        `Treated as production. Confirm it is a non-production environment first.`,
    );
  }
  return rawUrl;
}

/** Masks a secret for logs/reports. */
export function mask(value: string | undefined): string {
  return value ? '****' : '(unset)';
}
