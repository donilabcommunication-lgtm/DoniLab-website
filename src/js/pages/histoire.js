// Histoire d'un entrepreneur (modèle « founder story ») : histoire.html?e=slug.
// Le texte est composé à partir de ENTREPRENEURS (data.js). Champs facultatifs par entrepreneur :
// headline, intro, quote, year, programme, story (tableau de { title, paras }) pour remplacer le texte généré.
import { ENTREPRENEURS, SITE_URL, storyDescription } from '../data.js';
import { esc, arrow } from '../render.js';
import { entSlug, ventures, initVentures } from '../ventures.js';

const first = (n) => n.split(/\s+/)[0];
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);

function storyOf(e) {
  const f = first(e.name);
  const sector = lc(e.sector);
  return {
    headline: e.headline || `${e.company} : faire grandir une entreprise de ${sector} à ${e.place.split(',')[0]}`,
    intro: e.intro || `${e.company} est l’une des entreprises accompagnées par Donilab. ${e.wins[0]} : retour sur un parcours d’entrepreneur(e) au Mali.`,
    quote: e.quote || '',
    year: e.year || '2024',
    programme: e.programme || 'Orange Corners Mali',
    sections: e.story || [
      { title: `Une entreprise ancrée à ${e.place.split(',')[0]}`, paras: [
        `${e.name} a lancé ${e.company} à ${e.place}, dans la filière ${sector}. Comme beaucoup d’entrepreneur(e)s au Mali, ${f} a démarré avec peu de moyens, une forte connaissance du terrain et l’envie de créer de la valeur localement.`,
        `L’activité tournait, mais restait peu planifiée : la production, les ventes et la clientèle cible n’étaient pas encore structurées.` ] },
      { title: 'L’accompagnement Donilab', paras: [
        `En rejoignant le programme ${e.programme || 'Orange Corners Mali'}, ${f} a suivi les formations de Donilab : modèle d’affaires, gestion, marketing et vente, avec un coach dédié tout au long du parcours.`,
        `__QUOTE__`,
        `Les sessions de coaching ont permis de passer des idées à un plan concret, étape par étape, avec des objectifs mesurables.` ] },
      { title: 'Ce qui a changé', paras: e.wins.map((w) => `${w}.`).concat([`Des résultats qui donnent à ${e.company} les bases pour se développer durablement.`]) },
      { title: 'Et maintenant', paras: [
        `${f} veut aujourd’hui consolider ${e.company}, gagner de nouveaux clients et créer des emplois dans sa communauté. Donilab continue de suivre l’entreprise à travers son réseau de mentors et de partenaires.` ] },
    ],
  };
}


// Coordonnées de l'entreprise (tirées de sa page Facebook) : téléphone, WhatsApp, e-mail, site, réseaux
const ICONS = {
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 7.8 19.6Z"/><path d="M9 9.5c.3 2 1.8 3.8 4 4.6l1.2-1.1 2 1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  fb: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15Z"/>',
  tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3a5 5 0 0 0 5 5"/>',
};
const ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function contactOf(e) {
  const rows = [];
  if (e.phone) rows.push(`<a href="tel:${e.phone.replace(/\s/g, '')}">${ico('tel')}<span>${esc(e.phone)}</span></a>`);
  if (e.whatsapp) rows.push(`<a href="https://wa.me/${e.whatsapp}" target="_blank" rel="noopener">${ico('wa')}<span>WhatsApp</span></a>`);
  if (e.email) rows.push(`<a href="mailto:${e.email}">${ico('mail')}<span>${esc(e.email)}</span></a>`);
  if (e.website) rows.push(`<a href="${e.website}" target="_blank" rel="noopener">${ico('web')}<span>${esc(host(e.website))}</span></a>`);
  if (e.tiktok) rows.push(`<a href="${e.tiktok}" target="_blank" rel="noopener">${ico('tt')}<span>TikTok</span></a>`);
  const fb = e.facebook ? `<a class="btn btn-lime" href="${e.facebook}" target="_blank" rel="noopener">${ico('fb')} Page Facebook ${arrow()}</a>` : '';
  if (!rows.length && !fb) return '';
  return `<div class="story-contact"><p>Contacter ${esc(e.company)}</p>${rows.length ? `<div class="story-contact-list">${rows.join('')}</div>` : ''}${fb}</div>`;
}

const slugId = (t) => entSlug({ company: t });

export function render() {
  // histoire-<slug>.html (page générée au build, slug dans data-story) ou ancienne adresse histoire.html?e=<slug>
  const slug = document.body.dataset.story || new URLSearchParams(location.search).get('e');
  const i = Math.max(0, ENTREPRENEURS.findIndex((x) => entSlug(x) === slug));
  const e = ENTREPRENEURS[i];
  const s = storyOf(e);
  document.title = `${e.company} · Histoires d’entrepreneurs · Donilab`;
  // Référencement : chaque histoire a sa propre adresse, description et aperçu
  // (déjà écrits dans la page générée ; recalculés ici pour l’ancienne adresse ?e=)
  if (!document.body.dataset.story) {
    const url = `${SITE_URL}/histoire-${entSlug(e)}.html`;
    const desc = storyDescription(e, s.headline);
    const meta = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val);
    meta('link[rel="canonical"]', 'href', url);
    meta('meta[property="og:url"]', 'content', url);
    meta('meta[name="description"]', 'content', desc);
    meta('meta[property="og:description"]', 'content', desc);
    meta('meta[name="twitter:description"]', 'content', desc);
    meta('meta[property="og:title"]', 'content', document.title);
    meta('meta[name="twitter:title"]', 'content', document.title);
  }

  document.querySelector('#story-hero').innerHTML = `
    <div class="wrap story-hero-grid">
      <div>
        <nav class="crumbs" aria-label="Fil d’Ariane" data-load><a href="pour-les-entrepreneurs.html">Histoires d’entrepreneurs</a><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m4 2 4 4-4 4"/></svg><span>${esc(e.company)}</span></nav>
        <h1 class="story-title" data-load>${esc(s.headline)}</h1>
        <p class="story-intro" data-load>${esc(s.intro)}</p>
        <div class="story-by" data-load><img src="img/favicon.png" alt=""><div><b>Donilab</b><small>${esc(s.programme)} · ${esc(s.year)}</small></div></div>
      </div>
      <div class="story-photo" data-load><img src="${e.photo}" alt="${esc(e.name)}, ${esc(e.company)}" fetchpriority="high"></div>
    </div>`;

  const body = s.sections.map((sec) => `
      <h2 id="${slugId(sec.title)}">${esc(sec.title)}</h2>
      ${sec.paras.map((p) => p === '__QUOTE__' ? (s.quote ? `<blockquote><p>« ${esc(s.quote)} »</p><cite>${esc(e.name)}, ${esc(e.company)}</cite></blockquote>` : '') : `<p>${esc(p)}</p>`).join('')}`).join('');

  document.querySelector('#story-body').innerHTML = `
    <div class="story-col">
      <nav class="story-toc" aria-label="Sommaire" data-reveal>
        <p>Sommaire</p>
        <ul>${s.sections.map((sec) => `<li><a href="#${slugId(sec.title)}">${esc(sec.title)}</a></li>`).join('')}</ul>
      </nav>
      <div class="story-facts" data-reveal>
        ${e.logo ? `<img class="story-logo" src="${e.logo}" alt="Logo ${esc(e.company)}" loading="lazy">` : ''}
        <dl>
          <div><dt>Entreprise</dt><dd>${esc(e.company)}</dd></div>
          <div><dt>Secteur</dt><dd>${esc(e.sector)}</dd></div>
          <div><dt>Lieu</dt><dd>${esc(e.place)}</dd></div>
          <div><dt>Programme</dt><dd>${esc(s.programme)}</dd></div>
        </dl>
        ${contactOf(e)}
      </div>
      <article class="story-text">${body}</article>
      <div class="story-pitch" data-reveal>
        <p>Votre histoire commence ici</p>
        <h2>Vous avez un projet d’entreprise ?</h2>
        <a class="btn btn-lime" href="programmes.html">Candidater à un programme ${arrow()}</a>
      </div>
    </div>`;

  document.querySelector('#story-more').innerHTML = ventures('Autres histoires', ENTREPRENEURS.filter((x) => x !== e));
}

export function init({ gsap }) {
  initVentures(document, gsap);
}
