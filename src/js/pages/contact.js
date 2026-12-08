import { FAQ } from '../data.js';
import { esc } from '../render.js';
import { accordion } from '../ui.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#faq').innerHTML = FAQ.map(([q, a], i) => `
    <div class="faq-item">
      <button type="button" aria-expanded="false" aria-controls="faq-${i}">${esc(q)}<span class="faq-plus" aria-hidden="true"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 2v10M2 7h10"/></svg></span></button>
      <div class="faq-body" id="faq-${i}"><p>${esc(a)}</p></div>
    </div>`).join('');
}

export function init({ gsap, reduced }) {
  accordion($('#faq'));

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
