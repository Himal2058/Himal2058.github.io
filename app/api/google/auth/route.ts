import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * Starts the one-time Google OAuth consent used to obtain a refresh token.
 *
 * Visit /api/google/auth (optionally with ?key=YOUR_GOOGLE_SETUP_KEY) after
 * GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set in the environment.
 */
export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return new Response('GOOGLE_CLIENT_ID is not set in the environment.', { status: 500 });
  }

  const setupKey = process.env.GOOGLE_SETUP_KEY;
  if (setupKey && request.nextUrl.searchParams.get('key') !== setupKey) {
    return new Response('Not found.', { status: 404 });
  }

  const redirectUri = new URL('/api/google/callback', request.url).toString();
  const authorizeUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authorizeUrl.searchParams.set('client_id', clientId);
  authorizeUrl.searchParams.set('redirect_uri', redirectUri);
  authorizeUrl.searchParams.set('response_type', 'code');
  authorizeUrl.searchParams.set('scope', 'https://www.googleapis.com/auth/business.manage');
  authorizeUrl.searchParams.set('access_type', 'offline');
  authorizeUrl.searchParams.set('prompt', 'consent');
  if (setupKey) authorizeUrl.searchParams.set('state', setupKey);

  return NextResponse.redirect(authorizeUrl.toString());
}
