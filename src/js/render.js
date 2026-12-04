// Petits gabarits HTML partagés entre les pages
import { icon, ARROW, CHECK } from './icons.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const initials = (s) => s.split(/\s+/).filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join('');
export const arrow = () => `<span class="ar">${ARROW}</span>`;

export const figureItem = (f, tone, withIcon = true) => `
  <div class="figure">
    ${withIcon ? icon(f.icon, tone) : ''}
    <div><b data-count="${f.value}" data-dec="${f.dec}" data-suffix="${esc(f.suffix)}">${esc(String(f.value).replace('.', ','))}${esc(f.suffix)}</b><small>${esc(f.label)}</small></div>
  </div>`;

export const storyCard = (e) => `
  <article class="story-card">
    <div class="story-top tone-${e.color}${e.photo ? ' has-photo' : ''}">${e.photo ? `<img src="${e.photo}" alt="" loading="lazy" decoding="async">` : `<b>${esc(initials(e.company))}</b>`}<span>${esc(e.sector)}</span></div>
    <div class="story-body">
      <h3>${esc(e.company)}</h3>
      <p class="who">${esc(e.name)} · ${esc(e.place)}</p>
      <ul class="wins">${e.wins.map((w) => `<li>${CHECK}${esc(w)}</li>`).join('')}</ul>
    </div>
  </article>`;

export const storyCta = () => `
  <article class="story-card is-cta">
    <h3>Votre histoire, la prochaine ?</h3>
    <p>Rejoignez une prochaine cohorte et faites grandir votre entreprise avec Donilab.</p>
    <a class="btn btn-sm magnetic" href="contact.html#formulaire">Candidater ${arrow()}</a>
  </article>`;

export { icon, CHECK };
