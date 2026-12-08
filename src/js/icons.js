// Icônes Donilab : icônes au trait standard (jeu Lucide, licence ISC).
// Elles se dessinent à l'apparition (défilement) et s'animent au survol : voir styles/icons.css.
const ICONS = {
  accel: '<path pathLength="1" d="M16 7h6v6"/><path pathLength="1" d="m22 7-8.5 8.5-5-5L2 17"/>',
  form: '<path pathLength="1" d="M2 3h20"/><path pathLength="1" d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path pathLength="1" d="m7 21 5-5 5 5"/>',
  cube: '<path pathLength="1" d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path pathLength="1" d="m3.3 7 8.7 5 8.7-5"/><path pathLength="1" d="M12 22V12"/>',
  fab: '<path pathLength="1" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
  people: '<path pathLength="1" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path pathLength="1" d="M16 3.128a4 4 0 0 1 0 7.744"/><path pathLength="1" d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle pathLength="1" cx="9" cy="7" r="4"/>',
  target: '<circle pathLength="1" cx="12" cy="12" r="10"/><circle pathLength="1" cx="12" cy="12" r="6"/><circle pathLength="1" cx="12" cy="12" r="2"/>',
  coins: '<path pathLength="1" d="M13.744 17.736a6 6 0 1 1-7.48-7.48"/><path pathLength="1" d="M15 6h1v4"/><path pathLength="1" d="m6.134 14.768.866-.5 2 3.464"/><circle pathLength="1" cx="16" cy="8" r="6"/>',
  globe: '<circle pathLength="1" cx="12" cy="12" r="10"/><path pathLength="1" d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path pathLength="1" d="M2 12h20"/>',
  agro: '<path pathLength="1" d="M2 22 16 8"/><path pathLength="1" d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"/><path pathLength="1" d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"/><path pathLength="1" d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"/><path pathLength="1" d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4"/><path pathLength="1" d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0"/><path pathLength="1" d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0"/><path pathLength="1" d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0"/>',
  usine: '<path pathLength="1" d="M12 16h.01"/><path pathLength="1" d="M16 16h.01"/><path pathLength="1" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path pathLength="1" d="M8 16h.01"/>',
  leaf: '<path pathLength="1" d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path pathLength="1" d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',
  tech: '<path pathLength="1" d="M12 20v2"/><path pathLength="1" d="M12 2v2"/><path pathLength="1" d="M17 20v2"/><path pathLength="1" d="M17 2v2"/><path pathLength="1" d="M2 12h2"/><path pathLength="1" d="M2 17h2"/><path pathLength="1" d="M2 7h2"/><path pathLength="1" d="M20 12h2"/><path pathLength="1" d="M20 17h2"/><path pathLength="1" d="M20 7h2"/><path pathLength="1" d="M7 20v2"/><path pathLength="1" d="M7 2v2"/><rect pathLength="1" x="4" y="4" width="16" height="16" rx="2"/><rect pathLength="1" x="8" y="8" width="8" height="8" rx="1"/>',
  energie: '<path pathLength="1" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
  sante: '<path pathLength="1" d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path pathLength="1" d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  edu: '<path pathLength="1" d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path pathLength="1" d="M22 10v6"/><path pathLength="1" d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  pin: '<path pathLength="1" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle pathLength="1" cx="12" cy="10" r="3"/>',
  doc: '<path pathLength="1" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path pathLength="1" d="M14 2v5a1 1 0 0 0 1 1h5"/><path pathLength="1" d="M10 9H8"/><path pathLength="1" d="M16 13H8"/><path pathLength="1" d="M16 17H8"/>',
  star: '<path pathLength="1" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
  layers: '<path pathLength="1" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path pathLength="1" d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path pathLength="1" d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  orbit: '<path pathLength="1" d="M20.341 6.484A10 10 0 0 1 10.266 21.85"/><path pathLength="1" d="M3.659 17.516A10 10 0 0 1 13.74 2.152"/><circle pathLength="1" cx="12" cy="12" r="3"/><circle pathLength="1" cx="19" cy="5" r="2"/><circle pathLength="1" cx="5" cy="19" r="2"/>',
  sprout: '<path pathLength="1" d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"/><path pathLength="1" d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4"/><path pathLength="1" d="M5 21h14"/>',
  megaphone: '<path pathLength="1" d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path pathLength="1" d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path pathLength="1" d="M8 6v8"/>',
  phone: '<path pathLength="1" d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  mail: '<path pathLength="1" d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect pathLength="1" x="2" y="4" width="20" height="16" rx="2"/>',
  bulb: '<path pathLength="1" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path pathLength="1" d="M9 18h6"/><path pathLength="1" d="M10 22h4"/>',
  check: '<circle pathLength="1" cx="12" cy="12" r="10"/><path pathLength="1" d="m16 9-5.5 5.5L8 12"/>',
  rocket: '<path pathLength="1" d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path pathLength="1" d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path pathLength="1" d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path pathLength="1" d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/>',
  handshake: '<path pathLength="1" d="m11 17 2 2a1 1 0 1 0 3-3"/><path pathLength="1" d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path pathLength="1" d="m21 3 1 11h-2"/><path pathLength="1" d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path pathLength="1" d="M3 4h8"/>',
  calendar: '<rect pathLength="1" x="3" y="5" width="18" height="16" rx="2"/><path pathLength="1" d="M16 3v4M8 3v4M3 10h18"/>',
  clock: '<circle pathLength="1" cx="12" cy="12" r="10"/><path pathLength="1" d="M12 6v6l4 2"/>',
};

export function icon(name) {
  const body = ICONS[name];
  if (!body) return '';
  return `<svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export const ICON_NAMES = Object.keys(ICONS);

// Petites icônes d'interface (flèches)
export const ARROW = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4"/></svg>';
export const CHECK = '<span class="ck" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.2 5 8.5l4.5-5"/></svg></span>';
