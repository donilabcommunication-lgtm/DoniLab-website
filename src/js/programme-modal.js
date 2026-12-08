// Fiche programme : chaque programme a sa « page » standard qui s'ouvre en pop-up.
// Ouverture : tout élément avec data-programme="<slug>", ou une adresse en #<slug>
// (ex. programmes.html#tisal) qui peut être partagée.
import { gsap } from 'gsap';
import { PROGRAMMES, galleryUrl } from './data.js';
import { icon, ARROW } from './icons.js';
import { esc } from './render.js';
import { REDUCED, lenis } from './motion.js';

const BY_SLUG = new Map(PROGRAMMES.map((p, i) => [p.slug, i]));
let dlg, current = -1, opener = null, busy = false, baseTitle = document.title;

const FACTS = [
  ['partners', 'Partenaires', 'handshake'],
  ['zones', 'Zones d’intervention', 'pin'],
  ['duration', 'Durée', 'clock'],
];

// Galerie : la photo du programme, puis les photos de p.gallery
const photos = (p) => [
  ...(p.photo ? [{ full: `img/${p.photo}.jpg`, thumb: `img/${p.photo}.jpg` }] : []),
  ...(p.gallery || []).map((g) => ({ full: galleryUrl(g, 1600), thumb: galleryUrl(g, 700) })),
];
function gallery(p) {
  const list = photos(p);
  if (!list.length) return '';
  return `
      <section class="pm-gallery" aria-label="Galerie photos">
        <p class="eyebrow">${icon('star')}Galerie</p>
        <div class="pm-gal-grid" data-count="${Math.min(list.length, 5)}">
          ${list.map((ph, k) => `<button type="button" class="pm-gal-item" data-pm-photo="${k}" aria-label="Agrandir la photo ${k + 1} sur ${list.length}"><img src="${ph.thumb}" alt="Photo ${k + 1} du programme ${esc(p.name)}" loading="lazy" decoding="async"></button>`).join('')}
        </div>
      </section>`;
}

// Chiffres clés de la fiche (infographie en tête) : p.figs, sinon le chiffre principal
const figsOf = (p) => (p.figs?.length ? p.figs : [[p.fig, p.figLabel]]).slice(0, 3);

// Compteur : « 10 257 », « +54 % », « 6 mois »… le nombre monte, le reste du texte reste en place
function countUp(el) {
  const raw = el.dataset.pmCount, m = raw.match(/^(\D*)(\d[\d\s\u202f]*(?:[.,]\d+)?)(.*)$/);
  if (!m || REDUCED) return;
  const n = parseFloat(m[2].replace(/[\s\u202f]/g, '').replace(',', '.'));
  if (!(n > 1) || (/^\d{4}$/.test(raw) && n > 1900)) return; // pas d'animation sur une année
  const fmt = (v) => m[1] + Math.round(v).toLocaleString('fr-FR').replace(/\u202f/g, ' ') + m[3];
  const o = { v: 0 };
  gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', delay: .25, onUpdate: () => { el.textContent = fmt(o.v); }, onComplete: () => { el.textContent = raw; } });
}

function template(p, i) {
  const prev = PROGRAMMES[(i - 1 + PROGRAMMES.length) % PROGRAMMES.length];
  const next = PROGRAMMES[(i + 1) % PROGRAMMES.length];
  const facts = FACTS.filter(([k]) => p.facts?.[k]);
  return `
    <div class="pm-hero${p.photo ? '' : ' is-plain'}">
      ${p.photo ? `<img class="pm-hero-img" src="img/${p.photo}.jpg" alt="Programme ${esc(p.name)}">` : ''}
      <div class="pm-hero-top">
        <span class="pm-tag">${esc(p.cat)}</span>
      </div>
      ${p.logo ? `<span class="pm-logo"><img src="img/${p.logo}.jpg" alt="${esc(p.name)}"></span>` : ''}
    </div>

    <div class="pm-body">
      <section class="pm-info" data-n="${figsOf(p).length}" aria-label="Chiffres clés">
        ${figsOf(p).map(([v, l], k) => `<div class="pm-stat tone-${k}"><b data-pm-count="${esc(v)}">${esc(v)}</b><small>${esc(l)}</small></div>`).join('')}
      </section>

      <header class="pm-head">
        <h2 id="pm-title" class="pm-title">${esc(p.name)}</h2>
        <p class="pm-meta">${esc(p.meta)}</p>
      </header>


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
              <p class="eyebrow">Impact</p>
              <p>${esc(p.impact)}</p>
            </div>
          </section>
        </div>

        <aside class="pm-side">
          <p class="pm-side-title">En bref</p>
          <dl>
            <div><dt>Thématique</dt><dd>${esc(p.cat)}</dd></div>
            ${facts.map(([k, label, ic]) => `<div><dt>${label}</dt><dd>${esc(p.facts[k])}</dd></div>`).join('')}
            ${p.facts?.slogan ? `<div><dt>Signature</dt><dd>${esc(p.facts.slogan)}</dd></div>` : ''}
          </dl>
          <a class="btn btn-lime btn-sm pm-cta" href="contact.html#formulaire">Candidater ou nous écrire <span class="ar">${ARROW}</span></a>
          <button type="button" class="pm-share" data-pm-share><span>Copier le lien de la fiche</span></button>
        </aside>
      </div>

      ${gallery(p)}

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
    </div>
    <div class="pm-lightbox" hidden>
      <img class="pm-lb-img" alt="">
      <button type="button" class="pm-lb-btn is-prev" data-lb="-1" aria-label="Photo précédente"><span class="pm-step-ar is-prev">${ARROW}</span></button>
      <button type="button" class="pm-lb-btn is-next" data-lb="1" aria-label="Photo suivante"><span class="pm-step-ar">${ARROW}</span></button>
      <button type="button" class="pm-close pm-lb-close" data-lb-close aria-label="Fermer la photo"><span></span><span></span></button>
      <p class="pm-lb-count"></p>
    </div>`;
  document.body.append(dlg);

  dlg.addEventListener('cancel', (e) => { e.preventDefault(); if (lbOpen()) lbClose(); else close(); });
  dlg.addEventListener('click', (e) => {
    if (e.target.closest('[data-lb-close]') || e.target.classList.contains('pm-lightbox')) return lbClose();
    const lbStep = e.target.closest('[data-lb]');
    if (lbStep) return lbShow(lbIndex + +lbStep.dataset.lb);
    const ph = e.target.closest('[data-pm-photo]');
    if (ph) return lbShow(+ph.dataset.pmPhoto, true);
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
    if (lbOpen()) {
      if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
      if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
      return;
    }
    if (e.key === 'ArrowRight') swap((current + 1) % PROGRAMMES.length, 1);
    if (e.key === 'ArrowLeft') swap((current - 1 + PROGRAMMES.length) % PROGRAMMES.length, -1);
  });
}

// Visionneuse plein écran
let lbIndex = 0;
const lbOpen = () => dlg && !dlg.querySelector('.pm-lightbox').hidden;
function lbShow(k, opening) {
  const list = photos(PROGRAMMES[current]);
  if (!list.length) return;
  lbIndex = (k + list.length) % list.length;
  const box = dlg.querySelector('.pm-lightbox'), img = box.querySelector('.pm-lb-img');
  box.querySelector('.pm-lb-count').textContent = PROGRAMMES[current].name;
  const set = () => { img.src = list[lbIndex].full; img.alt = `Photo ${lbIndex + 1} sur ${list.length}`; };
  if (opening) {
    set(); box.hidden = false;
    if (!REDUCED) {
      gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: .35 });
      gsap.fromTo(img, { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .7, ease: 'expo.out' });
    }
    box.querySelector('.pm-lb-close').focus({ preventScroll: true });
  } else if (REDUCED) set();
  else gsap.to(img, { opacity: 0, x: -20, duration: .18, onComplete: () => { set(); gsap.fromTo(img, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: .45, ease: 'expo.out' }); } });
}
function lbClose() {
  const box = dlg.querySelector('.pm-lightbox');
  const done = () => { box.hidden = true; dlg.querySelector(`[data-pm-photo="${lbIndex}"]`)?.focus({ preventScroll: true }); };
  if (REDUCED) return done();
  gsap.to(box, { opacity: 0, duration: .25, onComplete: done });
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
  const hi = dlg.querySelector('.pm-hero-img');
  if (!dir && hi) tl.fromTo(hi, { scale: 1.25 }, { scale: 1, duration: 1.6 }, 0);
  tl.fromTo(c.querySelector('.pm-title'), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1 }, .1)
    .fromTo(c.querySelectorAll('.pm-stat'), { y: 50, opacity: 0, scale: .94 }, { y: 0, opacity: 1, scale: 1, duration: 1, stagger: .08 }, .05)
    .fromTo(c.querySelectorAll('.pm-meta, .pm-sec, .pm-side > *, .pm-gal-item, .pm-step'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .05 }, .18)
    .fromTo(c.querySelectorAll('.pm-tag, .pm-logo'), { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06 }, .2);
  c.querySelectorAll('[data-pm-count]').forEach(countUp);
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
    dlg.querySelector('.pm-lightbox').hidden = true;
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
