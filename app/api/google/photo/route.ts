import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

const PLACES_BASE = 'https://places.googleapis.com/v1';
const PHOTO_NAME = /^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/;

/**
 * Streams a Google Business Profile photo through our own domain so the Places
 * API key is never exposed to the browser.
 *
 * Cached at the edge for a day, which keeps us well inside the free photo quota.
 */
export async function GET(request: NextRequest) {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return new Response('Photo service is not configured.', { status: 404 });

  const name = request.nextUrl.searchParams.get('name');
  if (!name || !PHOTO_NAME.test(name)) {
    return new Response('Invalid photo reference.', { status: 400 });
  }

  const requestedWidth = Number(request.nextUrl.searchParams.get('w'));
  const width = Number.isFinite(requestedWidth)
    ? Math.min(Math.max(Math.round(requestedWidth), 100), 1600)
    : 900;

  const mediaUrl = `${PLACES_BASE}/${name}/media?maxWidthPx=${width}&key=${encodeURIComponent(key)}`;

  try {
    const response = await fetch(mediaUrl, {
      redirect: 'follow',
      next: { revalidate: 86400 },
    });

    if (!response.ok || !response.body) {
      return new Response('Photo unavailable.', { status: 502 });
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': response.headers.get('Content-Type') ?? 'image/jpeg',
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
      },
    });
  } catch {
    return new Response('Photo unavailable.', { status: 502 });
  }
}
