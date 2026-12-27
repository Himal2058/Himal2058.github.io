import { getReviewDatabase, logServerError } from '@/lib/customer-reviews';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Open /api/health/forms in a browser to check that enquiry, order and review
 * storage is reachable. Returns no keys, URLs or database details.
 */
export async function GET() {
  const headers = { 'Cache-Control': 'no-store' };
  const db = getReviewDatabase();
  if (!db) return Response.json({ ok: false, db: 'not_configured' }, { status: 503, headers });
  try {
    const response = await fetch(`${db.url}/rest/v1/`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
      headers: { apikey: db.key, ...(db.legacyServiceRoleKey ? { authorization: `Bearer ${db.legacyServiceRoleKey}` } : {}) }
    });
    if (response.ok) return Response.json({ ok: true, db: 'ok' }, { headers });
    console.error('[forms-api] /api/health/forms database answered status', response.status);
    return Response.json({ ok: false, db: 'unreachable', status: response.status }, { status: 503, headers });
  } catch (error) {
    logServerError('/api/health/forms', error);
    return Response.json({ ok: false, db: 'unreachable' }, { status: 503, headers });
  }
}
