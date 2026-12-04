import { PARTNER_LOGOS, FIGURES, EXPERTISES, ENTREPRENEURS, HUBS } from '../data.js';
import { icon, esc, figureItem, storyCard, storyCta, arrow } from '../render.js';
import { marquee, magnetic } from '../ui.js';
import { createGlobe } from '../globe.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#marquee').innerHTML = PARTNER_LOGOS.map((l) => `<span class="marquee-item"><img src="img/${l}.jpg" alt="" loading="lazy"></span>`).join('');
  $('#home-figures').innerHTML = FIGURES.map((f) => figureItem(f)).join('');
  $('#home-expertises').innerHTML = EXPERTISES.map((x, i) => `
    <a class="card exp-card" href="expertise.html#${x.id}" data-tilt>
      <div class="top"><span class="icon-box">${icon(x.icon)}</span><span class="num">0${i + 1}</span></div>
      <h3>${esc(x.title)}</h3>
      <p>${esc(x.text.split('.')[0])}.</p>
      <span class="link-arrow">Découvrir ${arrow()}</span>
    </a>`).join('');
  $('#stories-track').innerHTML = ENTREPRENEURS.map(storyCard).join('') + storyCta();
  $('#home-hubs').innerHTML = HUBS.map((h) => `<li${h.isNew ? ' class="is-new"' : ''}>${esc(h.name.replace('Donilab ', ''))}${h.isNew ? ' · nouveau' : ''}</li>`).join('');
}

export function init({ gsap, ScrollTrigger, reduced }) {
  marquee($('#marquee'));
  magnetic($('#stories-track'));

  // Histoires : la section se fige et les cartes défilent à l'horizontale
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1001px) and (prefers-reduced-motion: no-preference)', () => {
    const track = $('#stories-track');
    const pin = $('.stories-pin');
    const dist = () => track.scrollWidth - (window.innerWidth - track.getBoundingClientRect().left) + 40;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: .8, invalidateOnRefresh: true },
    });
    // Les cartes pivotent légèrement en entrant
    gsap.utils.toArray('.stories-track .story-card').forEach((card) => {
      card.style.transition = 'none'; // la transition CSS fausserait l'animation liée au défilement
      gsap.from(card, { rotate: 4, y: 60, opacity: .3, ease: 'power2.out', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 95%', end: 'left 55%', scrub: true } });
    });
  });

  // Héros : la photo suit légèrement le pointeur
  const media = $('.home-hero-media');
  if (media && !reduced && matchMedia('(pointer: fine)').matches) {
    const chips = media.querySelectorAll('[data-float]');
    media.addEventListener('pointermove', (e) => {
      const r = media.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      chips.forEach((c, i) => gsap.to(c, { x: x * (24 + i * 16), rotate: x * 3, duration: .8, ease: 'power3.out' }));
    });
    media.addEventListener('pointerleave', () => chips.forEach((c) => gsap.to(c, { x: 0, rotate: 0, duration: 1, ease: 'elastic.out(1,.5)' })));
  }

  const g = document.querySelector('[data-globe]');
  if (g) createGlobe(g, { mode: 'teaser', reduced });
  ScrollTrigger.refresh();
}
