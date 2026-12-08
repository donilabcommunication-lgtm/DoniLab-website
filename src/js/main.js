import '@fontsource/montserrat/latin-300.css';
import '@fontsource/montserrat/latin-400.css';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-600.css';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/fira-sans-condensed/latin-600.css';
import '@fontsource/fira-sans-condensed/latin-700.css';
import '../styles/base.css';
import '../styles/components.css';
import '../styles/icons.css';
import '../styles/pages.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initMotion, REDUCED } from './motion.js';
import { initUi } from './ui.js';
import { initProgrammeModal } from './programme-modal.js';
import { initIconHover } from './icon-hover.js';
import { initConsent } from './consent.js';

gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('js');

// Chaque page charge seulement son propre module
const PAGES = {
  home: () => import('./pages/home.js'),
  apropos: () => import('./pages/apropos.js'),
  programmes: () => import('./pages/programmes.js'),
  entrepreneurs: () => import('./pages/entrepreneurs.js'),
  histoire: () => import('./pages/histoire.js'),
  hubs: () => import('./pages/hubs.js'),
  rapport: () => import('./pages/rapport.js'),
  evenements: () => import('./pages/evenements.js'),
  contact: () => import('./pages/contact.js'),
};

async function boot() {
  const key = document.body.dataset.page;
  const mod = PAGES[key] ? await PAGES[key]() : {};

  mod.render?.();           // 1. contenus générés depuis data.js
  initUi();                 // 2. en-tête, menu, curseur, transitions
  const motion = initMotion(); // 3. animations au défilement
  mod.init?.({ gsap, ScrollTrigger, reduced: REDUCED, motion }); // 4. interactions propres à la page

  initIconHover();           // 5. icônes animées au survol seulement
  initConsent();             // 6. bandeau de confidentialité + mesure d’audience
  initProgrammeModal();      // 6. fiches programmes en pop-up (#slug)

  ScrollTrigger.refresh();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

boot();
