/**
 * Finishes the Decap CMS GitHub sign-in and posts the token back to the editor.
 * Requires GITHUB_OAUTH_CLIENT_ID and GITHUB_OAUTH_CLIENT_SECRET at runtime.
 * The secret must stay in Netlify environment variables, never in git.
 */
export default async function handler(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = readCookie(request.headers.get('cookie'), 'decap_oauth_state');

  if (!code || !state || !cookie || state !== cookie) {
    return text(400, 'Sign-in could not be confirmed. Close this window and try again from /admin/.');
  }

  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return text(
      500,
      'GitHub OAuth is not configured yet. Set GITHUB_OAUTH_CLIENT_ID and GITHUB_OAUTH_CLIENT_SECRET. See docs/owner-guide.md.',
    );
  }

  const origin = (process.env.URL || url.origin).replace(/\/$/, '');
  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: `${origin}/api/decap-callback`,
    }),
  });

  if (!tokenResponse.ok) {
    return text(502, 'GitHub did not complete sign-in. Close this window and try again.');
  }

  const data = await tokenResponse.json();
  if (!data.access_token) {
    return text(401, 'GitHub did not return a token. Check the OAuth app callback URL and try again.');
  }

  const allowed = allowedOrigins();
  const content = JSON.stringify({ token: data.access_token, provider: 'github' });
  const html = `<!doctype html>
<html lang="en-GB">
<meta charset="utf-8">
<title>Signing in to the editor</title>
<script>
const allowed = ${JSON.stringify(allowed)};
function allowedOrigin(origin) {
  return allowed.indexOf(origin) !== -1;
}
if (!window.opener) {
  document.body.textContent = 'Sign-in finished, but the editor window was closed. Return to /admin/ and try again.';
} else {
  window.addEventListener('message', function (event) {
    if (!allowedOrigin(event.origin)) return;
    window.opener.postMessage('authorization:github:success:' + ${JSON.stringify(content)}, event.origin);
  });
  window.opener.postMessage('authorizing:github', '*');
}
</script>
<p>Finishing sign-in…</p>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'Set-Cookie': 'decap_oauth_state=; HttpOnly; Secure; Path=/; Max-Age=0; SameSite=Lax',
    },
  });
}

function allowedOrigins() {
  const extra = (process.env.DECAP_OAUTH_ORIGINS || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return [
    'https://yourstayinn.com',
    'https://www.yourstayinn.com',
    (process.env.URL || '').replace(/\/$/, ''),
    ...extra,
  ].filter(Boolean);
}

function readCookie(header, name) {
  if (!header) return '';
  const parts = header.split(';');
  for (const part of parts) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return '';
}

function text(status, body) {
  return new Response(body, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  });
}
