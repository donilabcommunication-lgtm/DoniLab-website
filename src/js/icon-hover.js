// Icônes : elles se dessinent quand elles entrent à l'écran (classe .is-drawn)
// et se redessinent au survol de leur bloc (classe .ai-host sur la carte, le lien...).
import { REDUCED } from './motion.js';

const HOST = 'a, button, article, li, label, .card, .figure, .pm-card, .pm-fig, .eyebrow, [data-hover-icon]';

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-drawn');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' })
  : null;

function mark(root) {
  if (!(root instanceof Element)) return;
  const icons = root.matches('svg.ai') ? [root] : root.querySelectorAll('svg.ai');
  icons.forEach((svg) => {
    (svg.parentElement.closest(HOST) || svg.parentElement).classList.add('ai-host');
    if (REDUCED || !io) svg.classList.add('is-drawn');
    else io.observe(svg);
  });
}

export function initIconHover() {
  mark(document.body);
  // Contenus ajoutés plus tard (fiches programmes, carte des hubs...)
  new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(mark)))
    .observe(document.body, { childList: true, subtree: true });
}
