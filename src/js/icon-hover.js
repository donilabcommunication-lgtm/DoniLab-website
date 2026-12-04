// Les icônes ne s'animent qu'au survol. Le « bloc » qui déclenche l'animation
// est la carte, le lien, le bouton ou le titre qui contient l'icône.
const HOST = 'a, button, article, li, label, .figure, .pm-card, .pm-fig, .eyebrow, [data-hover-icon]';

function mark(root) {
  if (!(root instanceof Element)) return;
  const icons = root.matches('svg.ai') ? [root] : root.querySelectorAll('svg.ai');
  icons.forEach((svg) => (svg.parentElement.closest(HOST) || svg.parentElement).classList.add('ai-host'));
}

export function initIconHover() {
  mark(document.body);
  // Contenus ajoutés plus tard (fiches programmes, carte des hubs...)
  new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(mark)))
    .observe(document.body, { childList: true, subtree: true });
}
