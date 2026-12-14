/**
 * Resolves allowed CORS origins from FRONTEND_URL (comma-separated) or defaults to localhost:3000.
 */
export function getCorsOrigin(): string | string[] | boolean {
  const raw = process.env.FRONTEND_URL;
  if (!raw) return 'http://localhost:3000';
  if (raw.trim() === '*') return true;
  const list = raw
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return list.length === 1 ? list[0] : list;
}
