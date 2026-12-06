// Petits gabarits HTML partagés entre les pages
import { icon, ARROW, CHECK } from './icons.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const initials = (s) => s.split(/\s+/).filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join('');
export const arrow = () => `<span class="ar">${ARROW}</span>`;

export const figureItem = (f, tone, withIcon = true) => `
  <div class="figure">
    ${withIcon ? icon(f.icon, tone) : ''}
    <div><b data-count="${f.value}" data-dec="${f.dec}" data-suffix="${esc(f.suffix)}">${esc(String(f.value).replace('.', ','))}${esc(f.suffix)}</b><small>${esc(f.label)}</small></div>
  </div>`;

export { icon, CHECK };
