// Histoire d'un entrepreneur (modèle « founder story ») : histoire.html?e=slug.
// Le texte est composé à partir de ENTREPRENEURS (data.js). Champs facultatifs par entrepreneur :
// headline, intro, quote, year, programme, story (tableau de { title, paras }) pour remplacer le texte généré.
import { ENTREPRENEURS } from '../data.js';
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
    quote: e.quote || `Avant, je travaillais au jour le jour. Aujourd’hui, je sais où va mon entreprise et comment la faire grandir.`,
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

const slugId = (t) => entSlug({ company: t });

export function render() {
  const slug = new URLSearchParams(location.search).get('e');
  const i = Math.max(0, ENTREPRENEURS.findIndex((x) => entSlug(x) === slug));
  const e = ENTREPRENEURS[i];
  const s = storyOf(e);
  document.title = `${e.company} · Histoires d’entrepreneurs · Donilab`;
  // Référencement : chaque histoire a sa propre adresse, description et aperçu
  const url = `https://donilab.vercel.app/histoire.html?e=${entSlug(e)}`;
  const desc = `${e.company}${e.sector ? ` (${e.sector})` : ''} : l’histoire d’une entreprise accompagnée par Donilab au Mali. ${s.headline || ''}`.replace(/^(.{0,155})\s.*$/s, '$1…');
  const meta = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val);
  meta('link[rel="canonical"]', 'href', url);
  meta('meta[property="og:url"]', 'content', url);
  meta('meta[name="description"]', 'content', desc);
  meta('meta[property="og:description"]', 'content', desc);
  meta('meta[property="og:title"]', 'content', document.title);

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
      ${sec.paras.map((p) => p === '__QUOTE__' ? `<blockquote><p>« ${esc(s.quote)} »</p><cite>${esc(e.name)}, ${esc(e.company)}</cite></blockquote>` : `<p>${esc(p)}</p>`).join('')}`).join('');

  document.querySelector('#story-body').innerHTML = `
    <div class="story-col">
      <nav class="story-toc" aria-label="Sommaire" data-reveal>
        <p>Sommaire</p>
        <ul>${s.sections.map((sec) => `<li><a href="#${slugId(sec.title)}">${esc(sec.title)}</a></li>`).join('')}</ul>
      </nav>
      <div class="story-facts" data-reveal>
        <dl>
          <div><dt>Entreprise</dt><dd>${esc(e.company)}</dd></div>
          <div><dt>Secteur</dt><dd>${esc(e.sector)}</dd></div>
          <div><dt>Lieu</dt><dd>${esc(e.place)}</dd></div>
          <div><dt>Programme</dt><dd>${esc(s.programme)}</dd></div>
        </dl>
        <a class="btn btn-lime" href="contact.html#formulaire">Contacter l’entreprise ${arrow()}</a>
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
