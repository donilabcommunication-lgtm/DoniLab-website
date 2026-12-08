import * as expertise from './expertise.js';
import { TEAM } from '../data.js';
import { esc, initials, arrow } from '../render.js';

const COLORS = ['#1f5ea8', '#0e2c52', '#94b521', '#5c8bc8', '#163a69', '#7a9619'];

export function render() {
  expertise.render();
  document.querySelector('#team').innerHTML = TEAM.map((m, i) => `
    <div class="member">
      ${m[2] ? `<div class="member-photo"><img src="${m[2]}" alt="${esc(m[0])}" loading="lazy" decoding="async"></div>` : `<div class="avatar" style="background:${COLORS[i % COLORS.length]}">${esc(initials(m[0]))}</div>`}
      <b>${esc(m[0])}</b><small>${esc(m[1])}</small>
    </div>`).join('') + `
    <a class="member is-join" href="contact.html#formulaire">
      <b>Rejoindre l’équipe</b><small>Offres d’emploi et de stage</small>
      <span class="link-arrow">Carrières ${arrow()}</span>
    </a>`;
}

export function init(ctx) {
  expertise.init(ctx);
}
