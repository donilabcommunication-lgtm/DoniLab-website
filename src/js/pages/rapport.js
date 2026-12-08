import { FIGURES, CHANGES, STORY, REPORTS, STUDIES } from '../data.js';
import { icon, esc, CHECK, figureItem } from '../render.js';
import { ventures, initVentures } from '../ventures.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#impact-panel').innerHTML = FIGURES.map((f) => figureItem(f, null, false)).join('');
  $('#changes').innerHTML = CHANGES.map(([ic, t, p]) => `<div class="card"><span class="icon-box">${icon(ic)}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('');
  $('#carousel').innerHTML = ventures('Histoires d’entrepreneurs');
  $('#reports').innerHTML = REPORTS.map((r) => `
    <a class="report" href="${r.url || 'contact.html#formulaire'}"${r.url ? ' target="_blank" rel="noopener" data-cursor="PDF"' : ' data-cursor="Demander"'}>
      <span class="report-cover">${r.cover ? `<img src="${r.cover}" alt="Couverture du rapport d’activité ${r.year}" loading="lazy" decoding="async">` : `<span class="report-plain"><img src="img/donilab-logo-dark.png" alt=""><b>Rapport ${r.year}</b></span>`}</span>
      <h3>Rapport d’activité ${r.year}</h3>
      <span class="dl">${r.url ? 'Télécharger le PDF' : 'Demander le rapport'} <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 2v9M3 7l4 4 4-4"/></svg></span>
    </a>`).join('');
  $('#studies').innerHTML = STUDIES.map((s) => `
    <a class="report is-study" href="${s.url}" target="_blank" rel="noopener" data-cursor="Lire">
      <span class="report-cover${s.square ? ' is-square' : ''}"><img src="${s.cover}" alt="Couverture de l’étude ${esc(s.title)}" loading="lazy" decoding="async"></span>
      <span class="report-tag">Étude · ${esc(s.year)}</span>
      <h3>${esc(s.title)}</h3>
      <p class="report-sub">${esc(s.sub)}</p>
      <p class="report-authors">${esc(s.authors)}</p>
      <span class="dl">Lire l’étude <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6"/></svg></span>
    </a>`).join('');
}

export function init({ gsap, reduced }) {
  initVentures(document, reduced ? null : gsap);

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
}
