import { defineConfig } from 'vite';
import { resolve, basename } from 'node:path';
import { readFileSync } from 'node:fs';
import { icon, ARROW } from './src/js/icons.js';

// Les 8 pages du site, dans l'ordre du menu
const PAGES = ['index', 'a-propos', 'programmes', 'pour-les-entrepreneurs', 'histoire', 'hubs', 'rapport', 'evenements', 'contact'];

// Insère les partials (header, footer...) : <!-- @include header -->
// et marque le lien du menu de la page courante.
function partials() {
  return {
    name: 'donilab-partials',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = basename(ctx.filename, '.html');
        return html
          .replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) =>
            readFileSync(resolve(import.meta.dirname, 'src/partials', `${name}.html`), 'utf8'))
          .replace(/<i data-icon="([\w-]+)"(?: data-tone="(\w+)")?><\/i>/g, (_, n, t) => icon(n, t))
          .replace(/<i data-arrow><\/i>/g, `<span class="ar">${ARROW}</span>`)
          .replace(new RegExp(`data-nav="${page}"`, 'g'), `data-nav="${page}" aria-current="page"`);
      },
    },
  };
}

export default defineConfig({
  base: './', // chemins relatifs : le site marche à la racine comme dans un sous-dossier (GitHub Pages)
  plugins: [partials()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(PAGES.map((p) => [p, resolve(import.meta.dirname, `${p}.html`)])),
    },
  },
});
