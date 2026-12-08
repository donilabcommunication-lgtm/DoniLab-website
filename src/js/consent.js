// Bandeau de consentement + mesure d’audience.
// Le site ne dépose aucun cookie. La mesure d’audience (Vercel Web Analytics,
// anonyme et sans cookie) ne se charge qu’après un « Accepter ».
const KEY = 'donilab-consent'; // 'yes' | 'no'

function loadAnalytics() {
  // Uniquement sur l’hébergement Vercel (le script n’existe pas ailleurs)
  if (window.__dlAnalytics || location.hostname.endsWith('github.io') || ['localhost', '127.0.0.1'].includes(location.hostname)) return;
  window.__dlAnalytics = true;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
}

function bar() {
  let el = document.querySelector('.consent-bar');
  if (el) return el;
  el = document.createElement('section');
  el.className = 'consent-bar';
  el.setAttribute('aria-label', 'Confidentialité');
  el.hidden = true;
  el.innerHTML = `
    <h2>Votre vie privée</h2>
    <p>Ce site n’utilise aucun cookie publicitaire. Avec votre accord, nous mesurons l’audience de façon anonyme, sans cookie, pour améliorer le site. <a href="confidentialite.html">En savoir plus</a></p>
    <div class="consent-actions">
      <button type="button" class="consent-no" data-consent="no">Refuser</button>
      <button type="button" class="consent-yes" data-consent="yes">Accepter</button>
    </div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    const v = b.dataset.consent;
    try { localStorage.setItem(KEY, v); } catch { /* navigation privée */ }
    if (v === 'yes') loadAnalytics();
    close(el);
  });
  return el;
}

function open() {
  const el = bar();
  el.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
}

function close(el) {
  el.classList.remove('is-in');
  setTimeout(() => { el.hidden = true; }, 450);
}

export function initConsent() {
  let v = null;
  try { v = localStorage.getItem(KEY); } catch { /* ignore */ }
  if (v === 'yes') loadAnalytics();
  else if (v !== 'no') setTimeout(open, 1800); // après l’animation d’entrée
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-consent-open]')) { e.preventDefault(); open(); }
  });
}
