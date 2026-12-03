import { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

function page(title: string, body: string): Response {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${title}</title>
    <style>body{font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 16px;line-height:1.6;color:#111}
    code,textarea{font-family:ui-monospace,monospace;font-size:13px}textarea{width:100%;height:110px;padding:10px;border:1px solid #ccc;border-radius:8px}
    .box{background:#f5f5f5;border:1px solid #ddd;border-radius:10px;padding:16px;margin:16px 0}</style></head>
    <body><h1>${title}</h1>${body}</body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const oauthError = searchParams.get('error');
  if (oauthError) {
    return page('Google authorization failed', `<p>Google returned: <code>${escapeHtml(oauthError)}</code></p>`);
  }

  const setupKey = process.env.GOOGLE_SETUP_KEY;
  if (setupKey && searchParams.get('state') !== setupKey) {
    return page('Invalid setup link', '<p>The setup key did not match. Open <code>/api/google/auth?key=...</code> again.</p>');
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return page(
      'Missing OAuth client',
      '<p>Set <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code> in your environment, then try again.</p>'
    );
  }

  const code = searchParams.get('code');
  if (!code) {
    return page('Missing authorization code', '<p>Google did not return a code. Start again at <code>/api/google/auth</code>.</p>');
  }

  const redirectUri = new URL('/api/google/callback', request.url).toString();

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
    cache: 'no-store',
  });

  const data = (await response.json().catch(() => null)) as
    | { refresh_token?: string; access_token?: string; error?: string; error_description?: string }
    | null;

  if (!response.ok || !data) {
    return page(
      'Token exchange failed',
      `<p>Google said: <code>${escapeHtml(data?.error_description || data?.error || `HTTP ${response.status}`)}</code></p>`
    );
  }

  if (!data.refresh_token) {
    return page(
      'No refresh token returned',
      '<p>Google only returns a refresh token on the first consent. Remove this app from your Google Account permissions, then run <code>/api/google/auth</code> again.</p>'
    );
  }

  return page(
    'Google Business Profile connected',
    `<p>Copy this refresh token and add it to Vercel as <code>GOOGLE_REFRESH_TOKEN</code>. It is shown only once.</p>
     <div class="box"><textarea readonly onclick="this.select()">${escapeHtml(data.refresh_token)}</textarea></div>
     <p>Then add these too (values from your Business Profile):</p>
     <ul>
       <li><code>GOOGLE_CLIENT_ID</code> — already set</li>
       <li><code>GOOGLE_CLIENT_SECRET</code> — already set</li>
       <li><code>GOOGLE_SETUP_KEY</code> — optional, lets you lock this page</li>
       <li><code>GOOGLE_BP_ACCOUNT_ID</code> — optional, auto-discovered if omitted</li>
       <li><code>GOOGLE_BP_LOCATION_ID</code> — optional, auto-discovered if omitted</li>
     </ul>
     <p>After adding the variables, redeploy the site. Reviews and photos will then load automatically.</p>`
  );
}
