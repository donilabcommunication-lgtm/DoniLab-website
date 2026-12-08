import { PROGRAMMES as ALL } from '../data.js';

const PROGRAMMES = ALL.filter((p) => !p.featured);
import { icon, esc } from '../render.js';
import { ARROW } from '../icons.js';
import { tilt } from '../ui.js';

const $ = (s) => document.querySelector(s);

export function render() {
  const cats = ['Tous', ...new Set(PROGRAMMES.map((p) => p.cat))];
  const count = (c) => (c === 'Tous' ? PROGRAMMES.length : PROGRAMMES.filter((p) => p.cat === c).length);
  $('#filters').innerHTML = cats.map((c, i) => `<button type="button" class="filter${i ? '' : ' is-on'}" data-cat="${esc(c)}" aria-pressed="${!i}">${esc(c)}<sup>${count(c)}</sup></button>`).join('');
  $('#programmes').innerHTML = PROGRAMMES.map((p, i) => `
    <article class="prog" data-cat="${esc(p.cat)}" data-tilt data-cursor="Voir la fiche">
      <div class="prog-photo${p.photo ? '' : ` is-fig tone-${i % 3}`}">
        ${p.photo ? `<img src="img/${p.photo}.jpg" alt="${esc(p.name)}" loading="lazy">` : `<span class="prog-bigfig"><b>${esc(p.fig)}</b><small>${esc(p.figLabel)}</small></span>`}
        <span class="prog-tag">${esc(p.cat)}</span>
        ${p.logo ? `<span class="prog-logo"><img src="img/${p.logo}.jpg" alt=""></span>` : ''}
      </div>
      <div class="prog-body">
        <h3><button type="button" class="prog-open" data-programme="${esc(p.slug)}">${esc(p.name)}</button></h3>
        <p class="prog-meta">${esc(p.meta)}</p>
        <p>${esc(p.text)}</p>
        ${p.photo ? `<div class="prog-impact"><b>${esc(p.fig)}</b><small>${esc(p.figLabel)}</small></div>` : ''}
        <span class="prog-more" aria-hidden="true">Voir la fiche <span class="ar">${ARROW}</span></span>
      </div>
    </article>`).join('');
}

export function init({ gsap, ScrollTrigger, reduced }) {
  const cards = [...document.querySelectorAll('.prog')];
  tilt($('#programmes'));

  if (!reduced) {
    ScrollTrigger.batch(cards, {
      start: 'top 90%',
      onEnter: (batch) => gsap.from(batch, { y: 80, opacity: 0, rotate: 2, duration: 1, ease: 'expo.out', stagger: .1 }),
      once: true,
    });
  }

  // Filtres : les cartes sortent, puis la grille se réorganise en douceur
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('.filter');
    if (!b) return;
    document.querySelectorAll('.filter').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    const cat = b.dataset.cat;
    const show = cards.filter((c) => cat === 'Tous' || c.dataset.cat === cat);
    const hide = cards.filter((c) => !show.includes(c));
    if (reduced) { hide.forEach((c) => { c.hidden = true; }); show.forEach((c) => { c.hidden = false; }); return; }
    const first = new Map(show.map((c) => [c, c.getBoundingClientRect()]));
    gsap.to(hide, {
      scale: .85, opacity: 0, duration: .35, ease: 'power2.in', stagger: .03,
      onComplete: () => {
        hide.forEach((c) => { c.hidden = true; });
        show.forEach((c) => { c.hidden = false; });
        show.forEach((c) => {
          const a = first.get(c), z = c.getBoundingClientRect();
          if (a && a.width) gsap.fromTo(c, { x: a.left - z.left, y: a.top - z.top }, { x: 0, y: 0, duration: .8, ease: 'expo.out' });
        });
        gsap.fromTo(show.filter((c) => +getComputedStyle(c).opacity < 1 || !first.get(c)?.width), { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .6, ease: 'back.out(1.6)', stagger: .05 });
        ScrollTrigger.refresh();
      },
    });
    if (!hide.length) gsap.to(show, { scale: 1, opacity: 1, duration: .5 });
  });
}
