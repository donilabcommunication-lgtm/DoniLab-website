// Entrepreneurs accompagnés : cartes photo + badge logo dans un carrousel (accueil et rapport).
// Photos provisoires (photo dans data.js), logos provisoires générés ici : remplacez-les par les vrais logos
// en ajoutant logo: 'img/entrepreneurs/nom.png' dans ENTREPRENEURS (data.js).
import { ENTREPRENEURS, entSlug } from './data.js';
import { esc } from './render.js';
import { REDUCED } from './motion.js';

// Formes de logos provisoires (blanc sur fond de couleur)
const MARKS = [
  '<path d="M24 44C10 40 6 26 10 8c14 4 20 18 14 36z"/><path d="M26 44c2-14 10-22 18-24 0 12-6 22-18 24z" opacity=".65"/>',
  '<circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="24" cy="24" r="7"/>',
  '<path d="M6 28 24 10l18 18-6 6-12-12-12 12z"/><path d="M6 42l18-18 18 18H30l-6-6-6 6z" opacity=".65"/>',
  '<path d="M6 6h18A18 18 0 0 1 6 24z"/><path d="M42 42H24a18 18 0 0 1 18-18z"/><path d="M24 6a18 18 0 0 1 18 18H24z" opacity=".65"/>',
  '<path d="M24 4c10 12 16 21 16 28a16 16 0 0 1-32 0c0-7 6-16 16-28z"/>',
  '<circle cx="24" cy="30" r="11"/><path d="M4 44h40v-4H4z"/><path d="M24 4v8M9 11l5 5M39 11l-5 5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  '<path d="M24 4 44 24 24 44 4 24z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M24 16l8 8-8 8-8-8z"/>',
];
const TONES = ['blue', 'lime', 'navy'];
const mark = (i, cls) => `<svg class="${cls}" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${MARKS[i % MARKS.length]}</svg>`;
const GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
const CHEV = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

export { entSlug };

// Chaque histoire a sa propre page (générée au build, voir build/seo.js) : histoire-<slug>.html
export const storyUrl = (e) => `histoire-${entSlug(e)}.html`;

export const card = (e, i) => `
  <a class="v-card" role="listitem" href="${storyUrl(e)}" aria-label="${esc(e.company)} : lire son histoire" data-cursor="Lire" draggable="false">
    <div class="v-photo tone-${TONES[i % TONES.length]}">
      <img class="v-img" src="${e.photo}" alt="${esc(e.name)}, ${esc(e.company)}" loading="lazy" decoding="async" draggable="false">
      <span class="v-badge">${e.logo ? `<img src="${e.logo}" alt="Logo ${esc(e.company)}" loading="lazy" decoding="async">` : `${mark(i, 'v-badge-mark')}<b>${esc(e.company)}</b>`}</span>
    </div>
    <div class="v-head"><h3>${esc(e.company)}</h3><span class="v-go">${GO}</span></div>
    <p class="v-text">${esc(e.sector)}, ${esc(e.place)}. ${esc(e.wins[0])}.</p>
  </a>`;

export function ventures(label = 'Entrepreneurs accompagnés', list = ENTREPRENEURS) {
  return `
    <div class="ventures">
      <button type="button" class="v-arrow is-prev" aria-label="Entrepreneur précédent" disabled>${CHEV('M15 18 9 12l6-6')}</button>
      <div class="v-track" tabindex="0" role="list" aria-label="${esc(label)}" data-cursor="Glisser">
        ${list.map((e) => card(e, ENTREPRENEURS.indexOf(e))).join('')}
      </div>
      <button type="button" class="v-arrow is-next" aria-label="Entrepreneur suivant">${CHEV('m9 18 6-6-6-6')}</button>
    </div>`;
}

export function initVentures(root, gsap) {
  root.querySelectorAll('.ventures').forEach((box) => {
    const track = box.querySelector('.v-track');
    const prev = box.querySelector('.is-prev'), next = box.querySelector('.is-next');
    const cards = [...track.children];
    const step = (d) => track.scrollBy({ left: d * (cards[0].offsetWidth + 20), behavior: REDUCED ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    track.addEventListener('dragstart', (e) => e.preventDefault());
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    // Glisser à la souris
    let drag = null;
    // La classe is-dragging (qui coupe les clics sur les cartes) n'est posée qu'après un vrai glissé : un simple clic ouvre l'histoire.
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, left: track.scrollLeft, moved: 0 }; });
    window.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx)); if (drag.moved > 6) { track.classList.add('is-dragging'); track.scrollLeft = drag.left - dx; } });
    window.addEventListener('pointerup', () => { if (!drag) return; track.classList.remove('is-dragging'); const moved = drag.moved; drag = null; if (moved > 6) track.addEventListener('click', (ev) => ev.preventDefault(), { capture: true, once: true }); });

    // Apparition : les cartes montent l'une après l'autre, le logo central tourne en place
    if (!REDUCED && gsap) {
      cards.forEach((c) => { c.style.opacity = 0; });
      const io = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        gsap.fromTo(cards, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .08, clearProps: 'transform' });
        gsap.from(track.querySelectorAll('.v-img'), { scale: 1.18, duration: 1.6, ease: 'expo.out', stagger: .08, clearProps: 'transform' });
        gsap.from(track.querySelectorAll('.v-badge'), { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .35, clearProps: 'transform,opacity' });
      }, { rootMargin: '0px 0px -10% 0px' });
      io.observe(track);
    }
  });
}
