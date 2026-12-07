// Page « Pour les entrepreneurs » : une histoire par entrepreneur accompagné (ENTREPRENEURS dans data.js).
// Chaque bloc a une ancre (#nom-de-l-entreprise) : les cartes du carrousel de l'accueil y mènent.
import { ENTREPRENEURS } from '../data.js';
import { esc, CHECK, arrow } from '../render.js';
import { entSlug } from '../ventures.js';
import { lenis } from '../motion.js';

const TONES = ['blue', 'lime', 'navy'];

export function render() {
  document.querySelector('#ent-list').innerHTML = ENTREPRENEURS.map((e, i) => `
    <article class="ent" id="${entSlug(e)}">
      <div class="ent-tile v-photo tone-${TONES[i % TONES.length]}" data-reveal="clip">
        <img class="v-img" src="${e.photo}" alt="${esc(e.name)}, ${esc(e.company)}" loading="lazy" decoding="async">
      </div>
      <div class="ent-body">
        <p class="eyebrow" data-reveal>${esc(e.sector)} · ${esc(e.place)}</p>
        <h2 class="split">${esc(e.company)}</h2>
        <p class="ent-who" data-reveal>Fondée et dirigée par <b>${esc(e.name)}</b>.</p>
        <h3 class="ent-sub" data-reveal>Ce que l’accompagnement a changé</h3>
        <ul class="gains" data-stagger>${e.wins.map((w) => `<li>${CHECK}${esc(w)}</li>`).join('')}</ul>
        <a class="link-arrow" href="contact.html#formulaire" data-reveal>Écrire la vôtre avec Donilab ${arrow()}</a>
      </div>
    </article>`).join('');
}

export function init() {
  // Arrivée depuis une carte de l'accueil : aller directement à l'histoire choisie
  const target = location.hash && document.querySelector(location.hash);
  if (target) setTimeout(() => (lenis ? lenis.scrollTo(target, { offset: -100, immediate: true }) : target.scrollIntoView()), 300);
}
