// Micro-interactions communes à toutes les pages
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUCED, lenis } from './motion.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const FINE = window.matchMedia('(pointer: fine)').matches;

function header() {
  const h = $('#header');
  if (!h) return;
  let last = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      h.classList.toggle('is-scrolled', y > 20);
      h.classList.toggle('is-hidden', y > 400 && y > last && !document.body.classList.contains('menu-open'));
      last = y;
    },
  });
  // Effet « roulement » du texte des liens du menu
  $$('.menu a').forEach((a) => {
    const t = a.textContent.trim();
    a.innerHTML = `<span class="roll-mask"><span class="roll" data-text="${t}">${t}</span></span>`;
    a.setAttribute('aria-label', t);
  });
}

function mobileMenu() {
  const burger = $('#burger');
  const panel = $('#mobile-menu');
  if (!burger || !panel) return;
  const set = (open) => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    panel.setAttribute('aria-hidden', !open);
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  burger.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  $$('a', panel).forEach((a) => a.addEventListener('click', () => set(false)));
}

function cursor() {
  const c = $('.cursor');
  if (!c || !FINE || REDUCED) return;
  document.documentElement.classList.add('has-cursor');
  const dot = $('.cursor-dot', c), ring = $('.cursor-ring', c), label = $('em', ring);
  const dx = gsap.quickTo(dot, 'x', { duration: .12, ease: 'power3' }), dy = gsap.quickTo(dot, 'y', { duration: .12, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
  window.addEventListener('pointermove', (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); }, { passive: true });
  window.addEventListener('pointerdown', () => c.classList.add('is-down'));
  window.addEventListener('pointerup', () => c.classList.remove('is-down'));
  document.addEventListener('pointerover', (e) => {
    const lab = e.target.closest('[data-cursor]');
    const link = e.target.closest('a, button, label, input, select, textarea');
    c.classList.toggle('is-label', !!lab && (!link || link.matches('.prog-open')));
    c.classList.toggle('is-link', !!link);
    if (lab) label.textContent = lab.dataset.cursor;
  });
  document.addEventListener('pointerleave', () => gsap.to(c, { opacity: 0, duration: .2 }));
  document.addEventListener('pointerenter', () => gsap.to(c, { opacity: 1, duration: .2 }));
}

// Boutons aimantés : ils suivent légèrement le pointeur
export function magnetic(root = document) {
  if (!FINE || REDUCED) return;
  $$('.magnetic', root).forEach((b) => {
    if (b.dataset.mag) return;
    b.dataset.mag = '1';
    const ar = $('.ar', b);
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2), y = (e.clientY - r.top - r.height / 2);
      b.style.setProperty('--mx', `${x * .2}px`);
      b.style.setProperty('--my', `${y * .35}px`);
      if (ar) ar.style.transform = `translate(${x * .12}px, ${y * .2}px)`;
    });
    b.addEventListener('pointerleave', () => {
      b.style.setProperty('--mx', '0px');
      b.style.setProperty('--my', '0px');
      if (ar) ar.style.transform = '';
    });
  });
}

// Inclinaison 3D légère des cartes au survol
export function tilt(root = document) {
  if (!FINE || REDUCED) return;
  $$('[data-tilt]', root).forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      gsap.to(card, { rotateY: px * 8, rotateX: -py * 8, transformPerspective: 900, duration: .5, ease: 'power3.out' });
    });
    card.addEventListener('pointerleave', () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: .8, ease: 'elastic.out(1, .5)' }));
  });
}

// Transition de page : le rideau bleu monte, puis on change de page
function pageTransitions() {
  const panel = $('.curtain-panel');
  if (!panel || REDUCED) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.protocol.startsWith('mailto') || url.protocol.startsWith('tel')) return;
    if (url.pathname === location.pathname && url.hash) return; // ancre sur la même page
    if (url.href === location.href) { e.preventDefault(); return; }
    e.preventDefault();
    gsap.timeline()
      .set(panel, { transformOrigin: 'bottom' })
      .to(panel, { scaleY: 1, duration: .7, ease: 'expo.inOut' })
      .call(() => { location.href = url.href; });
  });
  // Retour arrière (cache du navigateur) : on rouvre la page
  window.addEventListener('pageshow', (e) => { if (e.persisted) gsap.set(panel, { scaleY: 0 }); });
}

function toTop() {
  const b = $('#to-top');
  if (!b) return;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      b.style.setProperty('--progress', self.progress.toFixed(3));
      b.classList.toggle('is-visible', self.scroll() > 700);
    },
  });
  b.addEventListener('click', () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' })));
}

// Logos défilants qui accélèrent avec la vitesse de défilement
export function marquee(track) {
  if (!track) return;
  track.innerHTML += track.innerHTML; // doublé pour une boucle sans couture
  if (REDUCED) return;
  const tween = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = Math.min(4, 1 + Math.abs(self.getVelocity()) / 400);
      gsap.to(tween, { timeScale: self.direction < 0 ? -v : v, duration: .3, overwrite: true });
      gsap.to(tween, { timeScale: self.direction < 0 ? -1 : 1, duration: 1.2, delay: .3 });
    },
  });
  track.addEventListener('pointerenter', () => gsap.to(tween, { timeScale: .15, duration: .6 }));
  track.addEventListener('pointerleave', () => gsap.to(tween, { timeScale: 1, duration: .6 }));
}

// Accordéon animé
export function accordion(root) {
  $$('.faq-item', root).forEach((item, i) => {
    const btn = $('button', item), body = $('.faq-body', item);
    const open = (on) => {
      item.classList.toggle('is-open', on);
      btn.setAttribute('aria-expanded', on);
      gsap.to(body, { height: on ? 'auto' : 0, duration: REDUCED ? 0 : .6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
    };
    btn.addEventListener('click', () => open(!item.classList.contains('is-open')));
    if (i === 0) open(true);
  });
}

export function initUi() {
  header();
  mobileMenu();
  cursor();
  magnetic();
  tilt();
  pageTransitions();
  toTop();
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
}
