// Fiche programme : chaque programme a sa « page » standard qui s'ouvre en pop-up.
// Ouverture : tout élément avec data-programme="<slug>", ou une adresse en #<slug>
// (ex. programmes.html#tisal) qui peut être partagée.
import { gsap } from 'gsap';
import { PROGRAMMES } from './data.js';
import { icon, ARROW } from './icons.js';
import { esc } from './render.js';
import { REDUCED, lenis } from './motion.js';

const BY_SLUG = new Map(PROGRAMMES.map((p, i) => [p.slug, i]));
let dlg, current = -1, opener = null, busy = false, baseTitle = document.title;

const pad = (n) => String(n).padStart(2, '0');
const FACTS = [
  ['partners', 'Partenaires', 'handshake'],
  ['zones', 'Zones d’intervention', 'pin'],
  ['duration', 'Durée', 'clock'],
  ['budget', 'Budget', 'coins'],
];

function template(p, i) {
  const prev = PROGRAMMES[(i - 1 + PROGRAMMES.length) % PROGRAMMES.length];
  const next = PROGRAMMES[(i + 1) % PROGRAMMES.length];
  const facts = FACTS.filter(([k]) => p.facts?.[k]);
  return `
    <div class="pm-hero">
      ${p.photo ? `<img class="pm-hero-img" src="img/${p.photo}.jpg" alt="">` : `<span class="pm-hero-icon">${icon('pin', 'light')}</span>`}
      <div class="pm-hero-top">
        <span class="pm-tag">${esc(p.cat)}</span>
        <span class="pm-count">Fiche programme · ${pad(i + 1)} / ${pad(PROGRAMMES.length)}</span>
      </div>
      ${p.logo ? `<span class="pm-logo"><img src="img/${p.logo}.jpg" alt="${esc(p.name)}"></span>` : ''}
    </div>

    <div class="pm-body">
      <header class="pm-head">
        <h2 id="pm-title" class="pm-title">${esc(p.name)}</h2>
        <p class="pm-meta">${esc(p.meta)}</p>
      </header>

      <div class="pm-figs">
        <div class="pm-fig is-lime"><b>${esc(p.fig)}</b><small>${esc(p.figLabel)}</small></div>
        ${p.facts?.duration && p.facts.duration !== p.fig ? `<div class="pm-fig"><small>Durée</small><b class="sm">${esc(p.facts.duration)}</b></div>` : ''}
        ${p.facts?.budget ? `<div class="pm-fig"><small>Budget</small><b class="sm">${esc(p.facts.budget)}</b></div>` : ''}
      </div>

      <div class="pm-grid">
        <div class="pm-main">
          <section class="pm-sec">
            <p class="eyebrow">${icon('layers')}Le programme</p>
            ${p.intro.map((t) => `<p>${esc(t)}</p>`).join('')}
          </section>
          <section class="pm-sec pm-duo">
            <div class="pm-card">
              <p class="eyebrow">${icon('target')}Public cible</p>
              <p>${esc(p.target)}</p>
            </div>
            <div class="pm-card is-blue">
              <p class="eyebrow">${icon('accel', 'light')}Impact</p>
              <p>${esc(p.impact)}</p>
            </div>
          </section>
        </div>

        <aside class="pm-side">
          <p class="pm-side-title">En bref</p>
          <dl>
            <div><dt>${icon('people')}Thématique</dt><dd>${esc(p.cat)}</dd></div>
            ${facts.map(([k, label, ic]) => `<div><dt>${icon(ic)}${label}</dt><dd>${esc(p.facts[k])}</dd></div>`).join('')}
            ${p.facts?.slogan ? `<div><dt>${icon('star')}Signature</dt><dd>${esc(p.facts.slogan)}</dd></div>` : ''}
          </dl>
          <a class="btn btn-lime btn-sm pm-cta" href="contact.html#formulaire">Candidater ou nous écrire <span class="ar">${ARROW}</span></a>
          <button type="button" class="pm-share" data-pm-share>${icon('megaphone')}<span>Copier le lien de la fiche</span></button>
        </aside>
      </div>

      <nav class="pm-nav" aria-label="Autres programmes">
        <button type="button" class="pm-step" data-pm-go="${esc(prev.slug)}"><span class="pm-step-ar is-prev">${ARROW}</span><span><small>Programme précédent</small><b>${esc(prev.name)}</b></span></button>
        <button type="button" class="pm-step is-next" data-pm-go="${esc(next.slug)}"><span><small>Programme suivant</small><b>${esc(next.name)}</b></span><span class="pm-step-ar">${ARROW}</span></button>
      </nav>
    </div>`;
}

function build() {
  dlg = document.createElement('dialog');
  dlg.className = 'pm';
  dlg.setAttribute('aria-labelledby', 'pm-title');
  dlg.innerHTML = `
    <div class="pm-backdrop" data-pm-close></div>
    <div class="pm-panel" data-lenis-prevent>
      <button type="button" class="pm-close" data-pm-close aria-label="Fermer la fiche"><span></span><span></span></button>
      <div class="pm-content"></div>
    </div>`;
  document.body.append(dlg);

  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('click', (e) => {
    if (e.target.closest('[data-pm-close]')) return close();
    // Lien vers une autre page : on ferme tout de suite pour laisser voir la transition
    if (e.target.closest('a[href]')) { dlg.close(); document.documentElement.classList.remove('pm-lock'); lenis?.start(); return; }
    const go = e.target.closest('[data-pm-go]');
    if (go) return swap(BY_SLUG.get(go.dataset.pmGo), go.classList.contains('is-next') ? 1 : -1);
    const share = e.target.closest('[data-pm-share]');
    if (share) {
      const url = location.href.split('#')[0] + '#' + PROGRAMMES[current].slug;
      const done = () => { share.querySelector('span').textContent = 'Lien copié'; setTimeout(() => { share.querySelector('span').textContent = 'Copier le lien de la fiche'; }, 2000); };
      navigator.clipboard?.writeText(url).then(done, done);
    }
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') swap((current + 1) % PROGRAMMES.length, 1);
    if (e.key === 'ArrowLeft') swap((current - 1 + PROGRAMMES.length) % PROGRAMMES.length, -1);
  });
}

function fill(i) {
  current = i;
  const p = PROGRAMMES[i];
  dlg.querySelector('.pm-content').innerHTML = template(p, i);
  dlg.querySelector('.pm-panel').scrollTop = 0;
  history.replaceState(null, '', '#' + p.slug);
  document.title = `${p.name} · Programmes · Donilab`;
}

function animateIn(dir = 0) {
  if (REDUCED) return;
  const c = dlg.querySelector('.pm-content');
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (!dir) tl.fromTo(dlg.querySelector('.pm-hero-img, .pm-hero-icon'), { scale: 1.25 }, { scale: 1, duration: 1.6 }, 0);
  tl.fromTo(c.querySelector('.pm-title'), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1 }, .1)
    .fromTo(c.querySelectorAll('.pm-meta, .pm-fig, .pm-sec, .pm-side > *, .pm-step'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .05 }, .18)
    .fromTo(c.querySelectorAll('.pm-tag, .pm-count, .pm-logo'), { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06 }, .2);
  return tl;
}

export function open(i, from) {
  if (i == null || i < 0) return;
  if (!dlg) build();
  if (dlg.open) return swap(i, 1);
  opener = from || document.activeElement;
  fill(i);
  dlg.showModal();
  document.documentElement.classList.add('pm-lock');
  lenis?.stop();
  if (!REDUCED) {
    const panel = dlg.querySelector('.pm-panel');
    const r = from?.getBoundingClientRect?.();
    gsap.fromTo(dlg.querySelector('.pm-backdrop'), { opacity: 0 }, { opacity: 1, duration: .5 });
    // La fenêtre « sort » de la carte cliquée
    const fx = r ? r.left + r.width / 2 - innerWidth / 2 : 0;
    const fy = r ? r.top + r.height / 2 - innerHeight / 2 : 120;
    gsap.fromTo(panel, { x: fx * .6, y: fy * .6, scale: .6, opacity: 0, clipPath: 'inset(10% 10% 10% 10% round 60px)' },
      { x: 0, y: 0, scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: .9, ease: 'expo.out', clearProps: 'clipPath' });
    gsap.fromTo(dlg.querySelector('.pm-close'), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: .7, delay: .35, ease: 'back.out(2)' });
  }
  animateIn();
  dlg.querySelector('.pm-close').focus({ preventScroll: true });
}

function swap(i, dir) {
  if (busy || i === current) return;
  if (REDUCED) { fill(i); return; }
  busy = true;
  const c = dlg.querySelector('.pm-content');
  gsap.to(c, {
    x: -60 * dir, opacity: 0, duration: .3, ease: 'power2.in',
    onComplete: () => {
      fill(i);
      gsap.fromTo(c, { x: 60 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: .6, ease: 'expo.out', clearProps: 'transform', onComplete: () => { busy = false; } });
      animateIn(dir);
    },
  });
}

export function close() {
  if (!dlg?.open || busy) return;
  const done = () => {
    dlg.close();
    document.documentElement.classList.remove('pm-lock');
    lenis?.start();
    history.replaceState(null, '', location.pathname + location.search);
    document.title = baseTitle;
    opener?.focus?.({ preventScroll: true });
    busy = false;
  };
  if (REDUCED) return done();
  busy = true;
  gsap.to(dlg.querySelector('.pm-backdrop'), { opacity: 0, duration: .4 });
  gsap.to(dlg.querySelector('.pm-panel'), { y: 80, scale: .94, opacity: 0, duration: .4, ease: 'power3.in', onComplete: done });
}

export function initProgrammeModal() {
  baseTitle = document.title;
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-programme]');
    if (!t || e.target.closest('.pm')) return;
    const i = BY_SLUG.get(t.dataset.programme);
    if (i == null) return;
    e.preventDefault();
    open(i, t.closest('.prog, .feature') || t);
  }, true); // capture : passe avant la transition de page

  const fromHash = () => {
    const i = BY_SLUG.get(decodeURIComponent(location.hash.slice(1)));
    if (i != null) open(i);
  };
  window.addEventListener('hashchange', fromHash);
  if (location.hash) setTimeout(fromHash, REDUCED ? 0 : 900);
}
