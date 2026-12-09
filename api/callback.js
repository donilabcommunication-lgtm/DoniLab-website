// Connexion GitHub du CMS (/admin), 2e étape : GitHub renvoie ici, on échange le code contre un jeton.
import { page } from './_oauth.js';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const cookie = (request.headers.get('cookie') || '').match(/(?:^|;\s*)cms-csrf=(\w+)/)?.[1];
  if (!code || !state) return page({ error: 'Code d’autorisation manquant. Réessayez.', errorCode: 'AUTH_CODE_REQUEST_FAILED' });
  if (!cookie || cookie !== state) return page({ error: 'Connexion interrompue (sécurité). Réessayez.', errorCode: 'CSRF_DETECTED' });
  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code }),
    });
    const data = await res.json();
    if (!data.access_token) return page({ error: data.error_description || data.error || 'Jeton refusé par GitHub.', errorCode: 'TOKEN_REQUEST_FAILED' });
    return page({ token: data.access_token });
  } catch {
    return page({ error: 'GitHub ne répond pas. Réessayez plus tard.', errorCode: 'TOKEN_REQUEST_FAILED' });
  }
}
