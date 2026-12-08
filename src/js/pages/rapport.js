import { FIGURES, CHANGES, REPORTS, STUDIES } from '../data.js';
import { icon, esc, figureItem } from '../render.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#impact-panel').innerHTML = FIGURES.map((f) => figureItem(f, null, false)).join('');
  $('#changes').innerHTML = CHANGES.map(([ic, t, p]) => `<div class="card"><span class="icon-box">${icon(ic)}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('');
  $('#reports').innerHTML = REPORTS.map((r) => `
    <a class="report" href="${r.url || 'contact.html#formulaire'}"${r.url ? ' target="_blank" rel="noopener" data-cursor="PDF"' : ' data-cursor="Demander"'}>
      <span class="report-cover">${r.cover ? `<img src="${r.cover}" alt="Couverture du rapport d’activité ${r.year}" loading="lazy" decoding="async">` : `<span class="report-plain"><img src="img/donilab-logo-dark.png" alt=""><b>Rapport ${r.year}</b></span>`}</span>
      <h3>Rapport d’activité ${r.year}</h3>
      <span class="xmore is-desk">
        <span class="xmore-title">Dans ce rapport</span>
        <span class="xmore-list"><span>Programmes menés en ${r.year}</span><span>Chiffres clés et impact</span><span>Partenaires et comptes</span></span>
        <span class="xmore-foot">${r.url ? 'PDF en ligne · lecture libre' : 'Disponible sur demande'}</span>
      </span>
      <span class="dl">${r.url ? 'Télécharger le PDF' : 'Demander le rapport'} <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 2v9M3 7l4 4 4-4"/></svg></span>
    </a>`).join('');
  $('#studies').innerHTML = STUDIES.map((s) => `
    <a class="report is-study" href="${s.url}" target="_blank" rel="noopener" data-cursor="Lire">
      <span class="report-cover${s.square ? ' is-square' : ''}"><img src="${s.cover}" alt="Couverture de l’étude ${esc(s.title)}" loading="lazy" decoding="async"></span>
      <span class="report-tag">Étude · ${esc(s.year)}</span>
      <h3>${esc(s.title)}</h3>
      <span class="xmore">
        <span class="report-sub">${esc(s.sub)}</span>
        <span class="report-authors">${esc(s.authors)}</span>
      </span>
      <span class="dl">Lire l’étude <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6"/></svg></span>
    </a>`).join('');
}

export function init() {}
