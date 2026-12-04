import { FIGURES, CHANGES, ENTREPRENEURS, STORY, REPORTS } from '../data.js';
import { icon, esc, CHECK, figureItem, storyCard, storyCta } from '../render.js';
import { magnetic } from '../ui.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#impact-panel').innerHTML = FIGURES.map((f) => figureItem(f, null, false)).join('');
  $('#changes').innerHTML = CHANGES.map(([ic, t, p]) => `<div class="card"><span class="icon-box">${icon(ic)}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('');
  $('#carousel').innerHTML = ENTREPRENEURS.map(storyCard).join('') + storyCta();
  $('#reports').innerHTML = REPORTS.map((r) => `
    <a class="report" href="#" data-cursor="PDF">
      <span class="report-cover"><img src="${r.cover}" alt="Couverture du rapport d’activité ${r.year}" loading="lazy" decoding="async"></span>
      <h3>Rapport d’activité ${r.year}</h3>
      <span class="dl">Télécharger le PDF <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 2v9M3 7l4 4 4-4"/></svg></span>
    </a>`).join('');
}

export function init({ gsap, reduced }) {
  magnetic($('#carousel'));

  // Avant / après : la pastille blanche glisse sous l'onglet choisi
  const toggle = document.querySelector('.toggle');
  const pill = toggle.querySelector('.toggle-pill');
  const tabs = [...toggle.querySelectorAll('button')];
  const say = $('#story-say');
  const setStory = (which, animate = true) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', t.dataset.story === which));
    const on = tabs.find((t) => t.dataset.story === which);
    pill.style.width = `${on.offsetWidth}px`;
    pill.style.transform = `translateX(${on.offsetLeft - 5}px)`;
    say.innerHTML = which === 'before'
      ? `<p>${esc(STORY.before)}</p>`
      : `<ul class="gains">${STORY.after.map((s) => `<li>${CHECK}${esc(s)}</li>`).join('')}</ul>`;
    if (animate && !reduced) gsap.from(say.firstElementChild.children.length ? say.firstElementChild.children : say.firstElementChild, { y: 20, opacity: 0, duration: .6, ease: 'expo.out', stagger: .07 });
  };
  tabs.forEach((t) => t.addEventListener('click', () => setStory(t.dataset.story)));
  setStory('before', false);
  window.addEventListener('resize', () => setStory(tabs.find((t) => t.getAttribute('aria-selected') === 'true').dataset.story, false));

  // Carrousel : boutons, clavier, glisser à la souris et barre de progression
  const car = $('#carousel');
  const bar = $('#carousel-bar');
  const step = (d) => { const c = car.querySelector('.story-card'); car.scrollBy({ left: d * (c.offsetWidth + 22), behavior: reduced ? 'auto' : 'smooth' }); };
  $('#prev').addEventListener('click', () => step(-1));
  $('#next').addEventListener('click', () => step(1));
  car.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  const progress = () => {
    const max = car.scrollWidth - car.clientWidth;
    const visible = car.clientWidth / car.scrollWidth;
    bar.style.width = `${visible * 100}%`;
    bar.style.transform = `translateX(${max ? (car.scrollLeft / max) * ((1 - visible) / visible) * 100 : 0}%)`;
  };
  car.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  progress();

  let drag = null;
  car.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, left: car.scrollLeft, moved: 0 }; car.classList.add('is-dragging'); });
  window.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; drag.moved = Math.abs(dx); car.scrollLeft = drag.left - dx; });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    car.classList.remove('is-dragging');
    drag = null;
  });
  car.addEventListener('click', (e) => { if (drag?.moved > 5) e.preventDefault(); }, true);
}
