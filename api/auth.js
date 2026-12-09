// Connexion GitHub du CMS (/admin), 1re étape : redirige vers GitHub.
// Variables d'environnement Vercel : GITHUB_CLIENT_ID et GITHUB_CLIENT_SECRET (application OAuth GitHub).
import { page } from './_oauth.js';

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const provider = searchParams.get('provider');
  if (provider !== 'github') return page({ provider: 'github', error: 'Seul GitHub est pris en charge.' });
  const id = process.env.GITHUB_CLIENT_ID;
  if (!id || !process.env.GITHUB_CLIENT_SECRET) return page({ error: 'GITHUB_CLIENT_ID ou GITHUB_CLIENT_SECRET manquant dans Vercel.', errorCode: 'MISCONFIGURED_CLIENT' });
  const state = crypto.randomUUID().replaceAll('-', '');
  const scope = /^(public_)?repo(,user)?$/.test(searchParams.get('scope') || '') ? searchParams.get('scope') : 'repo,user';
  const url = `https://github.com/login/oauth/authorize?${new URLSearchParams({ client_id: id, scope, state })}`;
  return new Response('', {
    status: 302,
    headers: { Location: url, 'Set-Cookie': `cms-csrf=${state}; HttpOnly; Path=/api; Max-Age=600; SameSite=Lax; Secure` },
  });
}
