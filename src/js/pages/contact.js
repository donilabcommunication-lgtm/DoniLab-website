import { FAQ, CALLS, PROGRAMMES } from '../data.js';
import { esc } from '../render.js';
import { ARROW } from '../icons.js';
import { accordion } from '../ui.js';

const $ = (s) => document.querySelector(s);

// ---------- Appels à candidatures (sujet « Candidater à un programme ») ----------
const PROG = new Map(PROGRAMMES.map((p) => [p.slug, p]));
const fmtDate = (t, withTime) => new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC', ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
}).format(t).replace(':', 'h');
const pad = (n) => String(n).padStart(2, '0');

const DONE = (c) => !(c.endsAt > Date.now());
// Ligne compacte : logo, nom, date limite, compte à rebours (ou « Terminé »)
function row(c) {
  const p = PROG.get(c.programme), done = DONE(c);
  return `
    <div class="call-row">
      <span class="call-logo">${p?.logo ? `<img src="${esc(p.logo)}" alt="" loading="lazy">` : `<i>${esc((p?.name || c.title).split(/[\s,:]+/)[0].slice(0, 6))}</i>`}</span>
      <span class="call-name"><b>${esc(c.title)}</b><small>${done ? (isNaN(c.endsAt) ? 'Clôturé' : 'Clôturé le ' + fmtDate(c.endsAt)) : 'Date limite : ' + fmtDate(c.endsAt, true)}</small></span>
      ${done
        ? '<span class="call-tag is-done">Terminé</span>'
        : `<span class="call-count" role="timer" aria-label="Temps restant"><span><b data-u="d">00</b>j</span><span><b data-u="h">00</b>h</span><span><b data-u="m">00</b>m</span><span><b data-u="s">00</b>s</span></span>`}
    </div>
    ${done ? '' : '<div class="call-track" aria-hidden="true"><i></i></div>'}
    ${(c.partners || []).length ? `<div class="call-partners"><small>Avec</small>${c.partners.filter((x) => x.logo).map((x) => `<span class="call-partner"><img src="${esc(x.logo)}" alt="" loading="lazy">${esc(x.name || '')}</span>`).join('')}</div>` : ''}`;
}

function callCard(c) {
  const p = PROG.get(c.programme), done = DONE(c);
  return `
    <article class="call ${done ? 'is-closed' : 'is-live'}" data-start="${c.opensAt}" data-end="${c.endsAt}">
      ${row(c)}
      ${done ? '' : `<div class="call-actions">
        ${c.url
          ? `<a class="call-btn" href="${esc(c.url)}" target="_blank" rel="noopener">Candidater <span class="ar">${ARROW}</span></a>`
          : '<span class="call-btn is-off" aria-disabled="true">Formulaire bientôt en ligne</span>'}
        ${p ? `<button class="call-more" type="button" data-programme="${esc(p.slug)}">Voir le programme</button>` : ''}
      </div>`}
    </article>`;
}

function renderCalls() {
  const now = Date.now();
  const open = CALLS.filter((c) => c.endsAt > now).sort((a, b) => a.endsAt - b.endsAt);
  const past = CALLS.filter((c) => !(c.endsAt > now));
  $('#calls').innerHTML = `
    <p class="calls-title">Ouvert en ce moment</p>
    ${open.length ? open.map(callCard).join('') : '<p class="calls-none">Aucun appel n’est ouvert en ce moment. Suivez notre page Facebook pour être prévenu(e) du prochain.</p>'}
    ${past.length ? `<p class="calls-sub">Appels terminés</p>${past.map(callCard).join('')}` : ''}`;
}

export function render() {
  renderCalls();
  $('#faq').innerHTML = FAQ.map(([q, a], i) => `
    <div class="faq-item">
      <button type="button" aria-expanded="false" aria-controls="faq-${i}">${esc(q)}<span class="faq-plus" aria-hidden="true"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 2v10M2 7h10"/></svg></span></button>
      <div class="faq-body" id="faq-${i}"><p>${esc(a)}</p></div>
    </div>`).join('');
}

export function init() {
  accordion($('#faq'));
  initCalls();

}

// Compte à rebours des appels ouverts
function initCalls() {
  const box = $('#calls');
  if (!box) return;

  const cards = [...box.querySelectorAll('.call.is-live')];
  if (!cards.length) return;
  const tick = () => {
    const now = Date.now();
    cards.forEach((card) => {
      const start = +card.dataset.start, end = +card.dataset.end;
      let left = Math.max(0, end - now);
      const d = Math.floor(left / 864e5); left -= d * 864e5;
      const h = Math.floor(left / 36e5); left -= h * 36e5;
      const m = Math.floor(left / 6e4); left -= m * 6e4;
      const s = Math.floor(left / 1e3);
      const vals = { d, h, m, s };
      card.querySelectorAll('[data-u]').forEach((el) => { const t = pad(vals[el.dataset.u]); if (el.textContent !== t) el.textContent = t; });
      const pct = start < end ? Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100)) : 100;
      card.querySelectorAll('.call-track i').forEach((i) => { i.style.width = pct.toFixed(2) + '%'; });
      card.classList.toggle('is-urgent', end - now < 7 * 864e5);
      if (end <= now) {
        card.classList.replace('is-live', 'is-closed');
        card.querySelectorAll('.call-count').forEach((el) => el.outerHTML = '<span class="call-tag is-done">Terminé</span>');
        card.querySelectorAll('.call-track, .call-btn').forEach((el) => el.remove());
      }
    });
  };
  tick();
  setInterval(tick, 1000);
}
