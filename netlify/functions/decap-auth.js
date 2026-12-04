/**
 * Starts the Decap CMS GitHub sign-in.
 * Requires GITHUB_OAUTH_CLIENT_ID at runtime (Netlify Functions scope).
 * Never put the client secret in this file.
 */
export default async function handler(request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return text(
      500,
      'GitHub OAuth is not configured yet. Set GITHUB_OAUTH_CLIENT_ID on the Netlify site. See docs/owner-guide.md.',
    );
  }

  const origin = siteOrigin(request);
  const redirectUri = `${origin}/api/decap-callback`;
  const state = crypto.randomUUID();
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', clientId);
  authorize.searchParams.set('redirect_uri', redirectUri);
  authorize.searchParams.set('scope', 'repo');
  authorize.searchParams.set('state', state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorize.toString(),
      'Cache-Control': 'no-store',
      'Set-Cookie': `decap_oauth_state=${state}; HttpOnly; Secure; Path=/; Max-Age=600; SameSite=Lax`,
    },
  });
}

function siteOrigin(request) {
  const fromEnv = (process.env.URL || '').replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  return new URL(request.url).origin;
}

function text(status, body) {
  return new Response(body, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  });
}
