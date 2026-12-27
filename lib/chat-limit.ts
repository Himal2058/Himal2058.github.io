import { databaseRequest, getReviewDatabase } from '@/lib/customer-reviews';

/**
 * Shared question counter kept in Supabase, so every Vercel server sees the same
 * numbers. Returns null when the database is not set up or cannot be reached;
 * the caller then falls back to its own in-memory counter, so the chat never
 * breaks because of the counter.
 */
async function hit(bucket: string, ttlSeconds: number): Promise<number | null> {
  const response = await databaseRequest(
    '/chat_hit',
    { method: 'POST', body: JSON.stringify({ p_bucket: bucket, p_ttl_seconds: ttlSeconds }) },
    'rpc',
  );
  if (!response?.ok) return null;
  const value = await response.json().catch(() => null);
  return typeof value === 'number' ? value : null;
}

export async function sharedLimit(
  ip: string,
  limits: { perVisitor: number; windowSeconds: number; perDay: number },
): Promise<'ok' | 'visitor' | 'day' | null> {
  if (!getReviewDatabase()) return null;
  const now = Math.floor(Date.now() / 1000);
  const window = Math.floor(now / limits.windowSeconds);
  const day = new Date().toISOString().slice(0, 10);
  const [visitor, today] = await Promise.all([
    hit(`ip:${ip}:${window}`, limits.windowSeconds * 2),
    hit(`day:${day}`, 2 * 24 * 3600),
  ]);
  if (visitor === null || today === null) return null;
  if (today > limits.perDay) return 'day';
  if (visitor > limits.perVisitor) return 'visitor';
  return 'ok';
}
