import { PROGRAMMES as ALL } from '../data.js';

const PROGRAMMES = ALL.filter((p) => !p.featured);
import { icon, esc } from '../render.js';
import { ARROW } from '../icons.js';

const $ = (s) => document.querySelector(s);

// Statut : un programme dont la dernière année est passée (ou sans « Depuis ») est terminé
const THIS_YEAR = new Date().getFullYear();
const isDone = (p) => {
  const d = p.facts?.duration || p.meta || '';
  if (/depuis/i.test(d)) return false;
  const years = (d.match(/\b(19|20)\d{2}\b/g) || []).map(Number);
  return years.length ? Math.max(...years) < THIS_YEAR : false;
};

export function render() {
  const cats = ['Tous', ...new Set(PROGRAMMES.map((p) => p.cat))];
  const count = (c) => (c === 'Tous' ? PROGRAMMES.length : PROGRAMMES.filter((p) => p.cat === c).length);
  const CAT_ICON = { Tous: 'layers', 'Réfugiés et déplacés': 'handshake', Innovation: 'bulb', Femmes: 'sante', Territoires: 'pin', Agriculture: 'sprout', Jeunes: 'rocket', 'Économie verte': 'leaf', Accélération: 'accel', Diaspora: 'globe' };
  $('#filters').innerHTML = cats.map((c, i) => `<button type="button" class="filter${i ? '' : ' is-on'}" data-cat="${esc(c)}" aria-pressed="${!i}">${icon(CAT_ICON[c] || 'star')}<span>${esc(c)}</span><sup>${count(c)}</sup></button>`).join('');
  $('#programmes').innerHTML = PROGRAMMES.map((p, i) => `
    <article class="prog${p.photo ? ' has-photo' : ` is-fig tone-${i % 3}`}${p.photo && i % 7 === 0 ? ' is-wide' : ''}" data-cat="${esc(p.cat)}" data-cursor="Voir la fiche">
      ${p.photo ? `<img class="prog-img" src="img/${p.photo}.jpg" alt="Programme ${esc(p.name)} : photo des participants" loading="lazy" decoding="async">` : `<span class="prog-bigfig"><b>${esc(p.fig)}</b><small>${esc(p.figLabel)}</small></span>`}
      <div class="prog-card">
        ${isDone(p) ? '<span class="prog-status">Terminé</span>' : '<span class="prog-status is-live">En cours</span>'}
        <p class="prog-kicker"><span class="prog-num">${String(i + 1).padStart(2, '0')}</span>${esc(p.cat)}</p>
        <h3><button type="button" class="prog-open" data-programme="${esc(p.slug)}">${esc(p.name)}</button></h3>
        <p class="prog-meta">${esc(p.meta)}</p>
        <div class="prog-x"><div>
          <p class="prog-x-text">${esc(p.text || '')}</p>
          ${p.figs ? `<ul class="prog-x-figs">${p.figs.slice(0, 2).map(([n, l]) => `<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}</ul>` : ''}
        </div></div>
        <span class="prog-more" aria-hidden="true">Lire la fiche <span class="ar">${ARROW}</span></span>
      </div>
    </article>`).join('');
}

export function init({ gsap, ScrollTrigger, reduced }) {
  const cards = [...document.querySelectorAll('.prog')];

  if (!reduced) {
    ScrollTrigger.batch(cards, {
      start: 'top 90%',
      onEnter: (batch) => gsap.from(batch, { y: 40, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08 }),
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
