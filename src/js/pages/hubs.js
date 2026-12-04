import { HUBS } from '../data.js';
import { icon, esc } from '../render.js';
import { createGlobe } from '../globe.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#hub-list').innerHTML = HUBS.map((h, i) => `
    <button type="button" class="hub-item" role="listitem" data-i="${i}" aria-pressed="false">
      <span class="hub-pin">${String(i + 1).padStart(2, '0')}</span>
      <span><b>${esc(h.name)}</b><small>${esc(h.role)}</small></span>
      ${h.isNew ? '<span class="hub-new">Nouveau</span>' : ''}
    </button>`).join('');
}

export function init({ gsap, reduced }) {
  const items = [...document.querySelectorAll('.hub-item')];
  const card = $('#hub-card');

  const showCard = (i) => {
    const h = HUBS[i];
    items.forEach((b, j) => { b.classList.toggle('is-on', j === i); b.setAttribute('aria-pressed', j === i); });
    card.innerHTML = `
      <h3>${esc(h.name)}</h3>
      <p>${esc(h.role)}</p>
      <p class="hub-line">${icon('pin')}${esc(h.address)}</p>
      <p class="hub-line">${icon(h.contact.includes('@') ? 'mail' : 'phone')}${esc(h.contact)}</p>`;
    if (!reduced) gsap.from(card.children, { y: 16, opacity: 0, duration: .6, ease: 'expo.out', stagger: .05 });
  };

  const g = document.querySelector('[data-globe]');
  const globe = g ? createGlobe(g, { mode: 'full', reduced, onSelect: showCard }) : null;

  items.forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    globe ? globe.select(i) : showCard(i);
  }));
  // Lien direct vers un hub : hubs.html#benin
  const fromHash = HUBS.findIndex((h) => location.hash && h.name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(location.hash.slice(1)));
  const start = fromHash >= 0 ? fromHash : 0;
  globe ? globe.select(start) : showCard(start);
}
