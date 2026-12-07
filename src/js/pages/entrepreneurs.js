// Page « Pour les entrepreneurs » : toutes les histoires en grille de cartes (ENTREPRENEURS dans data.js).
// Chaque carte ouvre l'histoire complète sur histoire.html?e=nom-de-l-entreprise.
import { ENTREPRENEURS } from '../data.js';
import { card, entSlug, storyUrl } from '../ventures.js';

export function render() {
  document.querySelector('#ent-list').innerHTML = ENTREPRENEURS.map((e, i) => card(e, i)).join('');
}

export function init() {
  // Anciens liens pour-les-entrepreneurs.html#slug : rediriger vers l'histoire
  const slug = location.hash.slice(1);
  const e = slug && ENTREPRENEURS.find((x) => entSlug(x) === slug);
  if (e) location.replace(storyUrl(e));
}
