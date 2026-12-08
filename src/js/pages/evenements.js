import { EVENTS } from '../data.js';
import { esc, icon } from '../render.js';

const $ = (s) => document.querySelector(s);
const OUT = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6"/></svg>';

export function render() {
  const next = EVENTS.filter((e) => e.upcoming);
  const past = EVENTS.filter((e) => !e.upcoming);
  $('#events-next').innerHTML = next.length ? next.map((e) => `
    <article class="event-next">
      <div class="event-next-img"><img src="${e.cover}" alt="${esc(e.title)}" loading="lazy" decoding="async"><span class="prog-status is-live">À venir</span></div>
      <div class="event-next-body">
        <p class="report-tag">Événement à venir</p>
        <h3>${esc(e.title)}</h3>
        <p>${esc(e.text)}</p>
        <dl class="event-facts">
          <div><dt>${icon('calendar')}Date</dt><dd>${esc(e.date)}</dd></div>
          <div><dt>${icon('clock')}Heure</dt><dd>${esc(e.time || 'À confirmer')}</dd></div>
          <div><dt>${icon('pin')}Lieu</dt><dd>${esc(e.place)}</dd></div>
        </dl>
      </div>
    </article>`).join('') : '<p class="lead">Aucun événement programmé pour le moment. Suivez-nous sur Facebook pour ne rien manquer.</p>';
  $('#events').innerHTML = past.map((e) => `
    <a class="report is-event" href="${e.url}" target="_blank" rel="noopener" data-cursor="Photos">
      <span class="report-cover"><img src="${e.cover}" alt="${esc(e.title)}" loading="lazy" decoding="async"></span>
      <span class="report-tag">${esc(e.date)} · ${esc(e.place)}</span>
      <h3>${esc(e.title)}</h3>
      <span class="xmore">
        <span class="report-sub">${esc(e.text)}</span>
      </span>
      <span class="dl">Voir les photos ${OUT}</span>
    </a>`).join('');
}
