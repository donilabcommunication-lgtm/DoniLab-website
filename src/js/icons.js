// Icônes animées Donilab.
// Règle de marque : les dégradés sont réservés aux icônes.
// Chaque élément animé porte une classe (bar, draw, spin, pulse...) définie dans styles/icons.css.

const ICONS = {
  accel: `<rect class="bar" x="6" y="40" width="11" height="18" rx="2" fill="url(#g3)"/><rect class="bar" x="20" y="30" width="11" height="28" rx="2" fill="url(#g3)"/><rect class="bar" x="34" y="20" width="11" height="38" rx="2" fill="url(#g3)"/><rect class="bar" x="48" y="10" width="11" height="48" rx="2" fill="url(#g1)"/><path class="draw" d="M4 34 22 22 34 26 56 6" fill="none" stroke="#94B521" stroke-width="3" stroke-linecap="round"/>`,
  form: `<rect x="4" y="10" width="56" height="36" rx="5" fill="url(#g3)"/><rect x="10" y="16" width="44" height="24" rx="3" fill="#fff" opacity=".85"/><path class="play" d="M28 22l11 6-11 6z" fill="#1F5EA8"/><path d="M20 56h24" stroke="#1F5EA8" stroke-width="2.4" stroke-linecap="round"/>`,
  cube: `<path class="lift" d="M32 6 58 20 32 34 6 20z" fill="url(#g2)" stroke="#1F5EA8" stroke-width="1.6"/><path d="M6 20l26 14v26L6 46z" fill="url(#g1)"/><path d="M58 20 32 34v26l26-14z" fill="url(#g3)"/>`,
  fab: `<g class="spin"><circle cx="26" cy="38" r="14" fill="url(#g1)"/><path d="M26 18v6M26 52v6M6 38h6M40 38h6M12 24l4 4M36 48l4 4M12 52l4-4M36 28l4-4" stroke="#1F5EA8" stroke-width="5" stroke-linecap="round"/><circle cx="26" cy="38" r="5" fill="#fff"/></g><circle class="pulse" cx="50" cy="14" r="8" fill="#94B521"/>`,
  people: `<circle class="bobs" cx="20" cy="18" r="10" fill="url(#g1)"/><path d="M4 52 8 34h24l4 18z" fill="url(#g2)"/><circle class="bobs2" cx="44" cy="26" r="9" fill="url(#g2)" stroke="#1F5EA8" stroke-width="2"/><path d="M28 60 32 42h24l4 18z" fill="url(#g3)"/>`,
  target: `<circle class="pulse" cx="30" cy="34" r="26" fill="#C9DAEE"/><circle cx="30" cy="34" r="17" fill="url(#g2)"/><circle cx="30" cy="34" r="8" fill="url(#g1)"/><path class="tick" d="M30 34 56 8" stroke="#1F5EA8" stroke-width="2.4" fill="none"/>`,
  coins: `<ellipse class="stack" cx="30" cy="48" rx="22" ry="8" fill="url(#g3)"/><ellipse class="stack" cx="30" cy="38" rx="22" ry="8" fill="url(#g2)" stroke="#1F5EA8" stroke-width="1.4"/><ellipse class="stack" cx="30" cy="28" rx="22" ry="8" fill="url(#g1)"/><circle class="pulse" cx="54" cy="14" r="6" fill="#94B521"/>`,
  globe: `<circle cx="32" cy="32" r="24" fill="url(#g1)"/><ellipse class="mer" cx="32" cy="32" rx="11" ry="24" fill="none" stroke="#fff" stroke-width="2"/><path d="M8 32h48M12 20h40M12 44h40" stroke="#fff" stroke-width="1.6" opacity=".7"/><circle class="pulse" cx="50" cy="16" r="5" fill="#94B521"/>`,
  agro: `<path class="sway" d="M32 60V14" stroke="#1F5EA8" stroke-width="2.4"/><path class="sway" d="M32 24c-12-2-18-10-18-16 10 0 16 6 18 16zM32 36c12-2 18-10 18-16-10 0-16 6-18 16zM32 48c-12-2-18-10-18-16 10 0 16 6 18 16z" fill="url(#g1)"/><circle class="pulse" cx="32" cy="10" r="5" fill="#94B521"/>`,
  usine: `<path d="M4 58V30l14 8v-8l14 8v-8l14 8V12h12v46z" fill="url(#g1)"/><rect class="glow" x="12" y="44" width="8" height="6" fill="#fff"/><rect class="glow d2" x="26" y="44" width="8" height="6" fill="#fff"/><rect class="glow d3" x="40" y="44" width="8" height="6" fill="#fff"/><circle class="pulse" cx="52" cy="6" r="4" fill="#94B521"/>`,
  leaf: `<path class="sway" d="M10 56C10 26 30 8 58 6c0 30-18 50-48 50z" fill="url(#g1)"/><path class="draw" d="M10 56 46 20" stroke="#fff" stroke-width="2.4" fill="none"/>`,
  tech: `<rect x="14" y="14" width="36" height="36" rx="6" fill="url(#g1)"/><rect class="glow" x="24" y="24" width="16" height="16" rx="3" fill="#94B521"/><path d="M22 6v8M32 6v8M42 6v8M22 50v8M32 50v8M42 50v8M6 22h8M6 32h8M6 42h8M50 22h8M50 32h8M50 42h8" stroke="#1F5EA8" stroke-width="2.4" stroke-linecap="round"/>`,
  energie: `<circle class="glow" cx="32" cy="32" r="22" fill="url(#g2)"/><path class="zap" d="M36 6 16 36h14l-4 22 20-32H32z" fill="url(#g1)"/>`,
  sante: `<circle class="pulse" cx="32" cy="32" r="28" fill="#C9DAEE"/><path class="play" d="M24 8h16v16h16v16H40v16H24V40H8V24h16z" fill="url(#g1)"/>`,
  edu: `<path class="lift" d="M32 10 62 24 32 38 2 24z" fill="url(#g1)"/><path d="M14 30v14c0 6 36 6 36 0V30L32 38z" fill="url(#g3)"/><path class="sway" d="M54 26v18" stroke="#94B521" stroke-width="3" stroke-linecap="round"/>`,
  pin: `<ellipse class="pulse" cx="32" cy="56" rx="14" ry="4" fill="#C9DAEE"/><path class="lift" d="M32 56C20 42 14 32 14 24a18 18 0 0 1 36 0c0 8-6 18-18 32z" fill="url(#g1)"/><circle cx="32" cy="24" r="7" fill="#fff"/>`,
  doc: `<path d="M12 4h28l14 14v42H12z" fill="url(#g1)"/><path d="M40 4v14h14" fill="#C9DAEE"/><rect class="bar" x="20" y="40" width="6" height="12" fill="#fff"/><rect class="bar" x="30" y="32" width="6" height="20" fill="#fff"/><rect class="bar" x="40" y="26" width="6" height="26" fill="#94B521"/>`,
  star: `<path class="lift" d="M32 4 38 22h18L42 33l5 19-15-11-15 11 5-19L8 22h18z" fill="url(#g1)"/><circle class="glow" cx="32" cy="27" r="6" fill="#fff"/>`,
  layers: `<path class="stack" d="M32 8 58 22 32 36 6 22z" fill="url(#g1)"/><path class="stack" d="M6 32l26 14 26-14-8-4-18 10-18-10z" fill="url(#g2)"/><path class="stack" d="M6 44l26 14 26-14-8-4-18 10-18-10z" fill="url(#g3)"/>`,
  orbit: `<circle cx="32" cy="32" r="20" fill="url(#g1)"/><ellipse class="spin" cx="32" cy="32" rx="30" ry="9" fill="none" stroke="#5C8BC8" stroke-width="2.4"/><circle class="pulse" cx="56" cy="18" r="5" fill="#94B521"/>`,
  sprout: `<path class="sway" d="M32 60V20" stroke="#1F5EA8" stroke-width="3" stroke-linecap="round"/><path class="sway" d="M32 30c-14-1-20-10-20-18 11 0 18 7 20 18zM32 40c14-1 20-10 20-18-11 0-18 7-20 18z" fill="url(#g1)"/><circle class="pulse" cx="32" cy="12" r="5" fill="#94B521"/>`,
  megaphone: `<path class="lift" d="M12 24 46 8v48L12 40z" fill="url(#g1)"/><rect x="4" y="24" width="12" height="16" rx="2" fill="url(#g3)"/><path class="glow" d="M54 22l6-4M54 32h7M54 42l6 4" stroke="#94B521" stroke-width="2.4" stroke-linecap="round"/>`,
  phone: `<rect class="lift" x="18" y="6" width="28" height="52" rx="6" fill="url(#g1)"/><rect x="23" y="13" width="18" height="30" rx="2" fill="#fff" opacity=".8"/><circle class="pulse" cx="32" cy="50" r="3" fill="#94B521"/>`,
  mail: `<rect x="6" y="14" width="52" height="38" rx="6" fill="url(#g3)"/><path class="lift" d="M8 18 32 36 56 18" fill="none" stroke="#fff" stroke-width="3"/><circle class="pulse" cx="54" cy="14" r="6" fill="#94B521"/>`,
  bulb: `<circle class="glow" cx="32" cy="26" r="24" fill="#C9DAEE"/><circle cx="32" cy="26" r="18" fill="url(#g1)"/><rect x="24" y="48" width="16" height="6" rx="2" fill="#1F5EA8"/><rect x="26" y="56" width="12" height="4" rx="2" fill="#1F5EA8"/><circle class="bobs" cx="26" cy="20" r="5" fill="#fff" opacity=".7"/>`,
  check: `<circle class="pulse" cx="32" cy="32" r="28" fill="#C9DAEE"/><circle cx="32" cy="32" r="22" fill="url(#g1)"/><path class="tick" d="M21 33l8 8 15-17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  rocket: `<path class="lift" d="M32 4c10 8 14 20 12 34H20C18 24 22 12 32 4z" fill="url(#g1)"/><circle cx="32" cy="22" r="5" fill="#fff"/><path d="M20 30 10 40v8l10-4zM44 30l10 10v8l-10-4z" fill="url(#g3)"/><path class="zap" d="M26 42h12l-6 16z" fill="#94B521"/>`,
  handshake: `<path class="bobs" d="M4 26 18 14l12 6-10 12z" fill="url(#g3)"/><path class="bobs2" d="M60 26 46 14 28 22l14 16z" fill="url(#g1)"/><path d="M20 32l10 10c2 2 6 2 8 0l6-6" fill="none" stroke="#1F5EA8" stroke-width="3" stroke-linecap="round"/><circle class="pulse" cx="32" cy="52" r="5" fill="#94B521"/>`,
  clock: `<circle cx="32" cy="32" r="26" fill="url(#g1)"/><circle cx="32" cy="32" r="20" fill="#fff" opacity=".9"/><path class="spin slow" d="M32 32V16" stroke="#1F5EA8" stroke-width="3" stroke-linecap="round"/><path d="M32 32h10" stroke="#94B521" stroke-width="3" stroke-linecap="round"/>`,
};

// Variante claire pour les fonds bleus ou nuit
const light = (s) => s.replace(/url\(#g1\)/g, 'url(#w1)').replace(/url\(#g[23]\)/g, 'url(#w2)').replace(/#1F5EA8/g, '#FFFFFF');

export function icon(name, tone) {
  const body = ICONS[name];
  if (!body) return '';
  return `<svg class="ai" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${tone === 'light' ? light(body) : body}</svg>`;
}

export const ICON_NAMES = Object.keys(ICONS);

// Petites icônes d'interface (flèches)
export const ARROW = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4"/></svg>';
export const CHECK = '<span class="ck" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.2 5 8.5l4.5-5"/></svg></span>';
