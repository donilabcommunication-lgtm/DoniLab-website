import { TRUST_LOGOS, PARTNER_LOGOS, FIGURES, EXPERTISES, HUBS, TESTIMONIALS, ENTREPRENEURS, HOME_FAQ } from '../data.js';
const storyOf = (t) => { const e = ENTREPRENEURS.find((x) => x.name === t.name); return e && storyUrl(e); };
import { icon, esc, figureItem, arrow } from '../render.js';
import { marquee, accordion } from '../ui.js';
import { ventures, initVentures, storyUrl } from '../ventures.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#faq').innerHTML = HOME_FAQ.map(([q, a], i) => `
    <div class="faq-item">
      <button type="button" aria-expanded="false" aria-controls="faq-${i}">${esc(q)}<span class="faq-plus" aria-hidden="true"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 2v10M2 7h10"/></svg></span></button>
      <div class="faq-body" id="faq-${i}"><p>${esc(a)}</p></div>
    </div>`).join('');
  $('#marquee-trust').innerHTML = TRUST_LOGOS.map(([f, name]) => `<span class="marquee-item"><img src="img/confiance/${f}.webp" alt="${esc(name)}" loading="lazy"></span>`).join('');
  $('#marquee').innerHTML = PARTNER_LOGOS.map(([l, href, name]) => `<a class="marquee-item" href="${href}"><img src="img/${l}.jpg" alt="${esc(name)}" loading="lazy"></a>`).join('');
  $('#home-figures').innerHTML = FIGURES.map((f) => figureItem(f)).join('');
  $('#home-expertises').innerHTML = EXPERTISES.map((x, i) => `
    <a class="card exp-card" href="a-propos.html#${x.id}" data-tilt>
      <div class="top"><span class="icon-box">${icon(x.icon)}</span></div>
      <h3>${esc(x.title)}</h3>
      <p>${esc(x.text.split('.')[0])}.</p>
      <span class="link-arrow">Découvrir ${arrow()}</span>
    </a>`).join('');
  $('#home-ventures').innerHTML = ventures();
  $('#testimonials').innerHTML = TESTIMONIALS.map((t, i) => `
    <figure class="t-item${i ? '' : ' is-on'}"${i ? ' aria-hidden="true"' : ''}>
      <blockquote>« ${esc(t.quote)} »</blockquote>
      <figcaption>
        <span class="t-avatar${t.photo ? '' : ' is-initials'}">${t.photo ? `<img src="${t.photo}" alt="Portrait de ${esc(t.name)}" loading="lazy" decoding="async">` : `<i aria-hidden="true">${esc(t.name.split(/\s+/).filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join(''))}</i>`}</span>
        <span><b>${esc(t.name)}</b><small>${esc(t.role)}</small>${storyOf(t) ? `<a class="t-link" href="${storyOf(t)}">Lire son histoire</a>` : ''}</span>
      </figcaption>
    </figure>`).join('');
  $('#home-hubs').innerHTML = HUBS.map((h) => `<li${h.isNew ? ' class="is-new"' : ''}>${esc(h.name.replace('Donilab ', ''))}${h.isNew ? ' · nouveau' : ''}</li>`).join('');
}

export function init({ gsap, ScrollTrigger, reduced }) {
  marquee($('#marquee'));
  marquee($('#marquee-trust'));
  accordion($('#faq'));
  initVentures(document, reduced ? null : gsap);

  // Témoignages : un à la fois, flèches + défilement automatique (pause au survol)
  const items = [...document.querySelectorAll('.t-item')];
  let cur = 0, timer = null;
  const show = (n) => {
    const prev = items[cur];
    cur = (n + items.length) % items.length;
    const next = items[cur];
    if (prev === next) return;
    prev.classList.remove('is-on'); prev.setAttribute('aria-hidden', 'true');
    next.classList.add('is-on'); next.removeAttribute('aria-hidden');
    if (!reduced) {
      gsap.fromTo(next.querySelector('blockquote'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'expo.out' });
      gsap.fromTo(next.querySelector('figcaption'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .9, delay: .12, ease: 'expo.out' });
    }
  };
  const auto = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => show(cur + 1), 7000); };
  document.querySelector('.t-btn.is-prev').addEventListener('click', () => { show(cur - 1); auto(); });
  document.querySelector('.t-btn.is-next').addEventListener('click', () => { show(cur + 1); auto(); });
  const sec = document.querySelector('.testimonials');
  sec.addEventListener('pointerenter', () => clearInterval(timer));
  sec.addEventListener('pointerleave', auto);
  auto();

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
  // Le globe (three.js) ne se charge qu’à l’approche de la section : accueil plus rapide
  if (g) {
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const { createGlobe } = await import('../globe.js');
      createGlobe(g, { mode: 'teaser', reduced });
    }, { rootMargin: '600px 0px' });
    io.observe(g);
  }
  ScrollTrigger.refresh();
}
