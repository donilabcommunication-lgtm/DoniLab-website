import { EXPERTISES, SECTORS } from '../data.js';
import { icon, esc, CHECK, arrow } from '../render.js';
import { magnetic } from '../ui.js';
import { lenis } from '../motion.js';

const $ = (s) => document.querySelector(s);

export function render() {
  $('#expertise-media').innerHTML = EXPERTISES.map((x, i) => `<img src="img/${x.photo}.jpg" alt="${esc(x.title)} chez Donilab"${i ? '' : ' class="is-on"'}>`).join('');
  $('#expertise-index').innerHTML = EXPERTISES.map((x, i) => `<li><button type="button" data-i="${i}"${i ? '' : ' class="is-on"'}>${esc(x.title)}</button></li>`).join('');
  $('#expertise-steps').innerHTML = EXPERTISES.map((x, i) => `
    <article class="exp-step" id="${x.id}" data-i="${i}">
      <span class="icon-box">${icon(x.icon)}</span>
      <p class="num">0${i + 1}</p>
      <h2 class="split">${esc(x.title)}</h2>
      <p class="who">Pour <b>${esc(x.who)}</b></p>
      <p class="lead">${esc(x.text)}</p>
      <ul class="gains">${x.gains.map((g) => `<li>${CHECK}${esc(g)}</li>`).join('')}</ul>
      <a class="btn magnetic" href="contact.html#formulaire">Démarrer avec nous ${arrow()}</a>
    </article>`).join('');
  $('#sectors').innerHTML = SECTORS.map(([ic, name]) => `<div class="sector"><span class="icon-box">${icon(ic)}</span>${esc(name)}</div>`).join('');
}

export function init({ gsap, ScrollTrigger, reduced }) {
  magnetic($('#expertise-steps'));
  const imgs = [...document.querySelectorAll('#expertise-media img')];
  const btns = [...document.querySelectorAll('#expertise-index button')];
  let current = 0;
  const show = (i) => {
    if (i === current) return;
    const prev = imgs[current];
    current = i;
    imgs.forEach((im) => im.classList.remove('is-on'));
    btns.forEach((b, j) => b.classList.toggle('is-on', j === i));
    const next = imgs[i];
    next.classList.add('is-on');
    if (reduced) return;
    gsap.set(imgs, { zIndex: 0 });
    gsap.set(prev, { zIndex: 1, clipPath: 'inset(0% 0% 0% 0%)' });
    gsap.fromTo(next, { zIndex: 2, clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'expo.inOut' });
  };
  document.querySelectorAll('.exp-step').forEach((step) => {
    ScrollTrigger.create({ trigger: step, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => self.isActive && show(+step.dataset.i) });
    // L'icône tourne en entrant dans la vue
    const box = step.querySelector('.icon-box');
    if (!reduced) {
      box.style.transition = 'none';
      gsap.from(box, { rotate: -45, scale: .5, duration: 1, ease: 'back.out(2)', scrollTrigger: { trigger: step, start: 'top 75%', once: true }, onComplete: () => gsap.set(box, { clearProps: 'transform,transition' }) });
    }
  });
  btns.forEach((b) => b.addEventListener('click', () => {
    const target = document.getElementById(EXPERTISES[+b.dataset.i].id);
    lenis ? lenis.scrollTo(target, { offset: -100, duration: 1.4 }) : target.scrollIntoView({ behavior: 'smooth' });
  }));
}
