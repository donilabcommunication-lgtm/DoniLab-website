// Animations : défilement fluide, apparitions, titres découpés,
// compteurs, parallaxe, texte qui s'allume, rideau d'entrée.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Les animations jouent toujours, même si l'ordinateur a « réduire les animations » activé
// (choix de Donilab). Pour les couper, ajoutez ?calme à l'adresse de la page.
export const REDUCED = new URLSearchParams(location.search).has('calme');
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

export let lenis = null;

// Format français : 1 872 · 1,15
export const formatNumber = (n, dec = 0) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }).replace(/[  ]/g, ' ');

// Découpe un titre en mots masqués (le texte reste lisible pour les lecteurs d'écran)
export function splitWords(el, inner = 'wi', outer = 'w') {
  if (el.dataset.splitDone) return $$(`.${inner}`, el);
  const text = el.textContent.trim();
  const safe = text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  // Titres : aria-label autorisé. Autres éléments (p…) : texte caché pour les lecteurs d’écran.
  const heading = /^H[1-6]$/.test(el.tagName);
  if (heading) el.setAttribute('aria-label', text);
  el.innerHTML = (heading ? '' : `<span class="visually-hidden">${safe}</span>`) + safe.split(/\s+/).map((w) => `<span class="${outer}" aria-hidden="true"><span class="${inner}">${w}</span></span>`).join(' ');
  el.dataset.splitDone = '1';
  return $$(`.${inner}`, el);
}

function countUp(el) {
  const to = parseFloat(el.dataset.count);
  const dec = +(el.dataset.dec || 0);
  const suffix = el.dataset.suffix || '';
  if (REDUCED) { el.textContent = formatNumber(to, dec) + suffix; return; }
  const o = { v: 0 };
  gsap.to(o, { v: to, duration: 2, ease: 'power3.out', onUpdate: () => { el.textContent = formatNumber(o.v, dec) + suffix; } });
}

function smoothScroll() {
  if (REDUCED) return;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // Liens d'ancre fluides
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -80, duration: 1.4 });
  }));
}

function intro() {
  const panel = document.querySelector('.curtain-panel');
  const logo = document.querySelector('.curtain-logo');
  const tl = gsap.timeline();
  const firstVisit = !sessionStorageGet('donilab-visited');
  sessionStorageSet('donilab-visited', '1');

  if (panel && !REDUCED) {
    if (firstVisit) {
      tl.fromTo(logo, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' })
        .to(logo, { opacity: 0, y: -20, duration: .4, ease: 'power2.in' }, '+=.25');
    }
    tl.to(panel, { scaleY: 0, transformOrigin: 'top', duration: .9, ease: 'expo.inOut' });
  } else if (panel) {
    gsap.set(panel, { scaleY: 0 });
  }

  // Titre principal et éléments du haut de page
  $$('[data-split-load]').forEach((h) => {
    const words = splitWords(h);
    if (REDUCED) return;
    tl.from(words, { yPercent: 115, rotate: 4, duration: 1.1, ease: 'expo.out', stagger: .07 }, firstVisit ? '-=.45' : '-=.5');
  });
  const loads = $$('[data-load]');
  if (!REDUCED && loads.length) {
    loads.forEach((l) => { l.style.transition = 'none'; });
    tl.from(loads, { y: 30, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, onComplete: () => gsap.set(loads, { clearProps: 'transform,opacity,transition' }) }, '-=.8');
  }

  const photo = document.querySelector('[data-hero-photo]');
  if (photo && !REDUCED) {
    tl.from(photo, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }, 0.15)
      .from(photo.querySelector('img'), { scale: 1.3, duration: 1.8, ease: 'expo.out' }, '<.3');
  }
  const chips = $$('[data-float]');
  if (chips.length && !REDUCED) {
    tl.from(chips, { y: 40, opacity: 0, scale: .9, duration: .9, ease: 'back.out(1.6)', stagger: .15 }, '-=.9');
    chips.forEach((c, i) => gsap.to(c, { y: -12, duration: 2.6 + i * .4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.6 }));
  }
  $$('[data-load] [data-count], .hero-stats [data-count]').forEach((el) => tl.call(() => countUp(el), null, '-=.6'));
  return tl;
}

function reveals() {
  // Titres de section découpés en mots
  $$('.split:not([data-split-load])').forEach((h) => {
    const words = splitWords(h);
    if (REDUCED) return;
    gsap.from(words, { yPercent: 115, rotate: 3, duration: 1.1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  if (REDUCED) return;

  $$('[data-reveal]').forEach((el) => {
    const type = el.dataset.reveal || 'up';
    if (type === 'clip') {
      enter(el, { clipPath: 'inset(18% 12% 18% 12% round 40px)', duration: 1.5, ease: 'expo.out' }, el, 'top 88%', 'clipPath');
      const img = el.querySelector('img');
      if (img) enter(img, { scale: 1.25, duration: 1.8, ease: 'expo.out' }, el, 'top 88%', 'scale');
    } else if (type === 'scale') {
      enter(el, { scale: .92, opacity: 0, y: 40, duration: 1.2, ease: 'expo.out' }, el, 'top 88%');
    } else {
      enter(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }, el, 'top 88%');
    }
  });

  $$('[data-stagger]').forEach((group) => {
    const items = [...group.children];
    if (!items.length) return;
    enter(items, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08 }, group, 'top 86%');
  });

  // Les icônes restent immobiles : elles ne s'animent qu'au survol (voir icons.css)
}

// Apparition unique au défilement. Les transitions CSS sont coupées pendant
// l'animation (sinon elles faussent les valeurs lues par GSAP), puis rétablies.
function enter(targets, vars, trigger, start, props = 'transform,opacity') {
  const list = gsap.utils.toArray(targets);
  list.forEach((t) => { t.style.transition = 'none'; });
  gsap.from(list, {
    ...vars,
    scrollTrigger: { trigger, start, once: true },
    onComplete: () => gsap.set(list, { clearProps: `${props},transition` }),
  });
}

function counters() {
  $$('[data-count]').forEach((el) => {
    if (el.closest('.hero-stats')) return; // géré par l'intro
    if (REDUCED) { countUp(el); return; }
    el.textContent = formatNumber(0, +(el.dataset.dec || 0)) + (el.dataset.suffix || '');
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el) });
  });
}

function parallax() {
  if (REDUCED) return;
  $$('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax) || 10;
    gsap.fromTo(el, { yPercent: -amount / 2 }, { yPercent: amount / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

// Texte qui s'allume mot après mot au défilement
function scrubText() {
  $$('.scrub-text').forEach((p) => {
    const words = splitWords(p, 'sw', 'swo');
    if (REDUCED) { words.forEach((w) => { w.style.opacity = 1; }); return; }
    gsap.to(words, { opacity: 1, ease: 'none', stagger: .1, scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: .6 } });
  });
}

function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch { return null; } }
function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch { /* navigation privée */ } }

export function initMotion() {
  smoothScroll();
  scrubText();
  reveals();
  counters();
  parallax();
  const tl = intro();
  return { lenis, intro: tl, countUp, splitWords };
}
