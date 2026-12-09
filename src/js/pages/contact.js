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
const facts = (c) => `
  <dl class="call-facts">
    ${c.audience ? `<div><dt>Pour qui</dt><dd>${esc(c.audience)}</dd></div>` : ''}
    ${c.zones ? `<div><dt>Zones</dt><dd>${esc(c.zones)}</dd></div>` : ''}
    ${c.duration ? `<div><dt>Durée</dt><dd>${esc(c.duration)}</dd></div>` : ''}
    <div><dt>Période</dt><dd>${fmtDate(c.opensAt)} au ${fmtDate(c.endsAt, true)}</dd></div>
  </dl>`;

// Ligne compacte : logo, nom, date limite, compte à rebours (ou « Terminé »)
function row(c) {
  const p = PROG.get(c.programme), done = DONE(c);
  return `
    <div class="call-row">
      <span class="call-logo">${p?.logo ? `<img src="${esc(p.logo)}" alt="" loading="lazy">` : `<i>${esc((p?.name || c.title).split(/[\s,:]+/)[0].slice(0, 6))}</i>`}</span>
      <span class="call-name"><b>${esc(c.title)}</b><small>${done ? 'Clôturé le ' + fmtDate(c.endsAt) : 'Date limite : ' + fmtDate(c.endsAt, true)}</small></span>
      ${done
        ? '<span class="call-tag is-done">Terminé</span>'
        : `<span class="call-count" role="timer" aria-label="Temps restant"><span><b data-u="d">00</b>j</span><span><b data-u="h">00</b>h</span><span><b data-u="m">00</b>m</span><span><b data-u="s">00</b>s</span></span>`}
    </div>
    ${done ? '' : '<div class="call-track" aria-hidden="true"><i></i></div>'}
    ${(c.partners || []).length ? `<div class="call-partners"><small>Avec</small>${c.partners.filter((x) => x.logo).map((x) => `<span class="call-partner"><img src="${esc(x.logo)}" alt="" loading="lazy">${esc(x.name || '')}</span>`).join('')}</div>` : ''}`;
}

function callCard(c) {
  const p = PROG.get(c.programme), done = DONE(c);
  const perks = (c.perks || []).map((x) => `<li>${esc(x)}</li>`).join('');
  return `
    <article class="call ${done ? 'is-closed' : 'is-live'}" tabindex="0" data-start="${c.opensAt}" data-end="${c.endsAt}" aria-label="${esc(c.title)}">
      ${row(c)}
      <div class="call-pop">
        ${row(c)}
        ${c.summary ? `<p class="call-sum">${esc(c.summary)}</p>` : ''}
        ${facts(c)}
        ${perks ? `<ul class="call-perks">${perks}</ul>` : ''}
        <div class="call-actions">
          ${done ? '' : c.url
            ? `<a class="call-btn" href="${esc(c.url)}" target="_blank" rel="noopener">Candidater <span class="ar">${ARROW}</span></a>`
            : '<span class="call-btn is-off" aria-disabled="true">Formulaire bientôt en ligne</span>'}
          ${p ? `<button class="call-more" type="button" data-programme="${esc(p.slug)}">Voir le programme</button>` : ''}
        </div>
      </div>
    </article>`;
}

function renderCalls() {
  const now = Date.now();
  const open = CALLS.filter((c) => c.endsAt > now).sort((a, b) => a.endsAt - b.endsAt);
  const past = CALLS.filter((c) => !(c.endsAt > now));
  $('#calls').innerHTML = `
    <p class="calls-title">Appels à candidatures</p>
    ${open.length ? open.map(callCard).join('') : '<p class="calls-none">Aucun appel n’est ouvert en ce moment. Écrivez-nous quand même : nous vous préviendrons du prochain.</p>'}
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

export function init({ gsap, reduced }) {
  accordion($('#faq'));
  initCalls();

  const form = $('#contact-form');
  const rules = [
    ['#f-name', (v) => v.trim().length > 1, 'Indiquez votre nom'],
    ['#f-mail', (v) => /^\S+@\S+\.\S+$/.test(v), 'Adresse e-mail invalide'],
    ['#f-msg', (v) => v.trim().length > 4, 'Écrivez quelques mots'],
    ['#f-ok', (_, el) => el.checked, 'Cochez la case pour que nous puissions vous répondre'],
  ];
  const started = Date.now(); // anti-spam : un robot remplit le formulaire en moins de 3 s
  const status = $('#form-status');
  const check = ([sel, test, msg]) => {
    const el = $(sel), field = el.closest('.field, .consent-wrap');
    field.classList.remove('has-error');
    field.querySelector('.error')?.remove();
    el.removeAttribute('aria-invalid');
    if (test(el.value, el)) return true;
    void field.offsetWidth; // relance l'animation de secousse
    field.classList.add('has-error');
    el.setAttribute('aria-invalid', 'true');
    field.insertAdjacentHTML('beforeend', `<span class="error" role="alert">${msg}</span>`);
    return false;
  };
  rules.slice(0, 3).forEach((r) => $(r[0]).addEventListener('blur', () => { if ($(r[0]).value) check(r); }));
  $('#f-ok').addEventListener('change', () => check(rules[3]));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = rules.map(check).every(Boolean);
    if (!ok) { form.querySelector('[aria-invalid]')?.focus(); return; }
    const btn = form.querySelector('[type=submit]');
    status.hidden = true;
    // Robot détecté (champ piège rempli ou envoi trop rapide) : on fait semblant d’envoyer
    const bot = $('#f-site').value || Date.now() - started < 3000;
    btn.disabled = true;
    if (!bot) {
      const data = Object.fromEntries(new FormData(form));
      delete data._honey;
      data._subject = `Site Donilab : ${data.sujet || 'message'} de ${data.nom}`;
      data._template = 'table';
      data._captcha = 'false';
      data._replyto = data.email;
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || String(json.success) === 'false') throw new Error(json.message || res.status);
      } catch {
        status.innerHTML = 'Le message n’a pas pu partir. Réessayez, ou écrivez-nous à <a href="mailto:contact@donilab.net">contact@donilab.net</a>.';
        status.hidden = false;
        btn.disabled = false;
        return;
      }
    }
    if (!reduced) await gsap.to(form.querySelector('.form-fields'), { opacity: 0, y: -20, duration: .4, ease: 'power2.in' });
    form.classList.add('is-sent');
    if (!reduced) gsap.from(form.querySelectorAll('.form-done > *'), { y: 24, opacity: 0, duration: .7, ease: 'back.out(1.6)', stagger: .08 });
    btn.disabled = false;
  });

  $('#form-again').addEventListener('click', () => {
    form.reset();
    form.classList.remove('is-sent');
    gsap.set(form.querySelector('.form-fields'), { opacity: 1, y: 0 });
  });
}

// Compte à rebours et ouverture des fiches au toucher (sur ordinateur : au survol)
function initCalls() {
  const box = $('#calls');
  if (!box) return;
  box.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    const card = e.target.closest('.call');
    if (!card) return;
    box.querySelectorAll('.call.is-open').forEach((el) => el !== card && el.classList.remove('is-open'));
    card.classList.toggle('is-open');
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('#calls')) box.querySelectorAll('.call.is-open').forEach((el) => el.classList.remove('is-open')); });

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
