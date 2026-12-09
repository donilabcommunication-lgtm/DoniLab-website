// Page de fin de connexion : transmet le jeton (ou l'erreur) à la fenêtre du CMS,
// uniquement si elle est sur le même domaine que cette page.
export function page({ provider = 'github', token, error, errorCode }) {
  const content = error ? { provider, error, errorCode } : { provider, token };
  const message = `authorization:${provider}:${error ? 'error' : 'success'}:${JSON.stringify(content)}`;
  const js = (v) => JSON.stringify(v).replaceAll('<', '\\u003c');
  const html = `<!doctype html><html><body><script>
(() => {
  const handshake = ${js(`authorizing:${provider}`)};
  const message = ${js(message)};
  window.addEventListener('message', ({ data, origin }) => {
    if (data === handshake && origin === location.origin) window.opener?.postMessage(message, origin);
  });
  window.opener?.postMessage(handshake, location.origin);
})();
</script></body></html>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Set-Cookie': 'cms-csrf=; HttpOnly; Path=/api; Max-Age=0; SameSite=Lax; Secure',
    },
  });
}
