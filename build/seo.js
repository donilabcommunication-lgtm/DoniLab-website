// Référencement (SEO) généré au build, à partir des mêmes données que le site (src/js/data.js, src/content) :
//  1. une page par histoire d'entrepreneur : histoire-<slug>.html, avec son titre, sa description,
//     son image d'aperçu et ses données structurées (Google lit tout sans exécuter le JavaScript) ;
//  2. des données structurées JSON-LD (schema.org) dans chaque page : fil d'Ariane, organisation,
//     événements, programmes, publications, hubs, FAQ ;
//  3. dist/sitemap.xml, avec toutes les pages et la date de dernière modification de chacune.
// En développement (npm run dev), /histoire-<slug>.html affiche histoire.html?e=<slug>.
import { resolve } from 'node:path';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createServer } from 'vite';

const ROOT = resolve(import.meta.dirname, '..');
const NAME = { index: 'Accueil', 'a-propos': 'À propos', programmes: 'Programmes', 'pour-les-entrepreneurs': 'Pour les entrepreneurs', hubs: 'Hubs', rapport: 'Publications', evenements: 'Événements', contact: 'Contact', confidentialite: 'Politique de confidentialité', conditions: 'Conditions générales' };
// Fichiers dont dépend chaque page (pour la date « lastmod » du sitemap)
const SOURCES = {
  index: ['src/content', 'src/js/data.js'], programmes: ['src/content/programmes'], rapport: ['src/content/rapports.json', 'src/content/etudes'],
  evenements: ['src/content/evenements'], contact: ['src/content/appels', 'src/content/faq.json'], 'pour-les-entrepreneurs': ['src/js/data.js'], hubs: ['src/js/data.js'],
};
const SITEMAP = { index: ['weekly', '1.0'], programmes: ['weekly', '0.9'], evenements: ['weekly', '0.8'], 'a-propos': ['monthly', '0.8'], 'pour-les-entrepreneurs': ['monthly', '0.8'], rapport: ['monthly', '0.7'], hubs: ['monthly', '0.7'], contact: ['monthly', '0.7'], confidentialite: ['yearly', '0.2'], conditions: ['yearly', '0.2'] };

const today = new Date().toISOString().slice(0, 10);
function lastmod(files) {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: ROOT, encoding: 'utf8' }).trim();
    return d || today;
  } catch { return today; }
}

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
const setMeta = (html, re, value) => html.replace(re, (m, a, _old, b) => `${a}${escAttr(value)}${b}`);
const attrRe = (sel) => new RegExp(`(<${sel}[^>]*?(?:content|href)=")([^"]*)(")`);

async function loadData() {
  const server = await createServer({ root: ROOT, configFile: false, logLevel: 'silent', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false } });
  try { return await server.ssrLoadModule('/src/js/data.js'); } finally { await server.close(); }
}

export function seo() {
  return {
    name: 'donilab-seo',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const m = req.url?.match(/^\/histoire-([a-z0-9-]+)\.html/);
        if (!m) return next();
        res.writeHead(302, { Location: `/histoire.html?e=${m[1]}` }).end();
      });
    },
    async closeBundle() {
      if (!existsSync(resolve(ROOT, 'dist/index.html'))) return; // seulement après un build
      const D = await loadData();
      const SITE = D.SITE_URL;
      const abs = (p) => (/^https?:/.test(p) ? p : `${SITE}/${String(p).replace(/^\.?\//, '')}`);
      const ORG = { '@id': `${SITE}/#org` };
      const pageUrl = (p) => (p === 'index' ? `${SITE}/` : `${SITE}/${p}.html`);
      const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) });
      const webPage = (p, html, type = 'WebPage') => ({
        '@type': type, '@id': `${pageUrl(p)}#page`, url: pageUrl(p), name: html.match(/<title>([^<]*)<\/title>/)?.[1],
        description: html.match(/<meta name="description" content="([^"]*)"/)?.[1], inLanguage: 'fr',
        isPartOf: { '@id': `${SITE}/#site` }, about: ORG,
        primaryImageOfPage: html.match(/<meta property="og:image" content="([^"]*)"/)?.[1],
      });
      const bamako = {
        '@type': 'LocalBusiness', '@id': `${SITE}/#bamako`, name: 'Donilab Bamako', parentOrganization: ORG,
        description: 'Siège de Donilab : incubateur, espace de coworking et fablab (DoniFab) à Bamako.',
        image: `${SITE}/og/a-propos.jpg`, url: `${SITE}/hubs.html`, telephone: '+223 70 09 16 09', email: 'contact@donilab.net',
        address: { '@type': 'PostalAddress', streetAddress: 'Sotuba ACI', addressLocality: 'Bamako', addressCountry: 'ML' },
        geo: { '@type': 'GeoCoordinates', latitude: 12.64, longitude: -8.0 },
      };
      const faq = (list) => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
      const place = (pl) => ({ '@type': 'Place', name: pl, address: { '@type': 'PostalAddress', addressLocality: pl, addressCountry: 'ML' } });

      // Données propres à chaque page
      const EXTRA = {
        index: () => [bamako, faq(D.HOME_FAQ)],
        contact: () => [bamako, faq(D.FAQ)],
        programmes: () => [{
          '@type': 'ItemList', name: 'Programmes d’accompagnement Donilab', numberOfItems: D.PROGRAMMES.length,
          itemListElement: D.PROGRAMMES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/programmes.html#${p.slug}`, name: p.name })),
        }],
        evenements: () => D.EVENTS.filter((e) => /^\d{4}-\d{2}-\d{2}/.test(e.start)).map((e) => ({
          '@type': 'Event', name: e.title, description: e.text, startDate: e.start,
          eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: place(e.place || 'Bamako'), image: e.cover ? [abs(e.cover)] : undefined, organizer: { '@type': 'Organization', name: 'Donilab', url: `${SITE}/` },
          url: `${SITE}/evenements.html`, isAccessibleForFree: true,
        })),
        rapport: () => [{
          '@type': 'ItemList', name: 'Publications de Donilab',
          itemListElement: [
            ...D.REPORTS.map((r) => ({ '@type': 'Report', name: `Rapport annuel Donilab ${r.year}`, datePublished: String(r.year), url: r.url || undefined, image: r.cover ? abs(r.cover) : undefined, author: ORG, inLanguage: 'fr' })),
            ...D.STUDIES.map((s) => ({ '@type': 'Report', name: s.title, abstract: s.sub, datePublished: String(s.year), url: s.url || undefined, image: s.cover ? abs(s.cover) : undefined, author: ORG, inLanguage: 'fr' })),
          ].map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
        }],
        hubs: () => D.HUBS.map((h) => ({
          '@type': 'LocalBusiness', name: h.name, description: h.role, parentOrganization: ORG, image: `${SITE}/og/hubs.jpg`,
          telephone: h.contact.startsWith('+') ? h.contact : undefined, email: h.contact.includes('@') ? h.contact : undefined,
          address: { '@type': 'PostalAddress', streetAddress: h.address, addressCountry: { MLI: 'ML', BEN: 'BJ', CIV: 'CI', FRA: 'FR' }[h.country] },
          geo: { '@type': 'GeoCoordinates', latitude: h.lat, longitude: h.lon },
        })),
        'pour-les-entrepreneurs': () => [{
          '@type': 'ItemList', name: 'Histoires d’entrepreneurs accompagnés par Donilab',
          itemListElement: D.ENTREPRENEURS.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/histoire-${D.entSlug(e)}.html`, name: e.company })),
        }],
      };

      const urls = [];
      for (const p of Object.keys(NAME)) {
        const file = resolve(ROOT, `dist/${p}.html`);
        if (!existsSync(file)) continue;
        let html = readFileSync(file, 'utf8');
        const graph = [webPage(p, html, p === 'a-propos' ? 'AboutPage' : p === 'contact' ? 'ContactPage' : ['index', 'confidentialite', 'conditions'].includes(p) ? 'WebPage' : 'CollectionPage')];
        if (p !== 'index') graph.push(crumbs([['Accueil', `${SITE}/`], [NAME[p], pageUrl(p)]]));
        graph.push(...(EXTRA[p]?.() || []));
        html = html.replace('</head>', `  ${ld(graph)}\n</head>`);
        writeFileSync(file, html);
        urls.push([pageUrl(p), lastmod([`${p}.html`, ...(SOURCES[p] || [])]), ...SITEMAP[p]]);
      }

      // Pages d'histoires : copie de histoire.html avec un <head> propre à chaque entrepreneur
      const tpl = readFileSync(resolve(ROOT, 'dist/histoire.html'), 'utf8');
      for (const e of D.ENTREPRENEURS) {
        const slug = D.entSlug(e);
        const url = `${SITE}/histoire-${slug}.html`;
        const title = `${e.company} · Histoires d’entrepreneurs · Donilab`;
        const desc = D.storyDescription(e);
        const og = `og/histoire-${e.photo.split('/').pop().replace(/\.\w+$/, '')}.jpg`;
        const image = existsSync(resolve(ROOT, 'public', og)) ? `${SITE}/${og}` : abs(e.photo);
        const alt = `${D.properName(e.name)}, ${e.company}`;
        let html = tpl
          .replace(/<title>[^<]*<\/title>/, `<title>${escText(title)}</title>`)
          .replace('<body data-page="histoire"', `<body data-page="histoire" data-story="${slug}"`);
        html = setMeta(html, attrRe('meta name="description"'), desc);
        html = setMeta(html, attrRe('meta property="og:title"'), title);
        html = setMeta(html, attrRe('meta name="twitter:title"'), title);
        html = setMeta(html, attrRe('meta property="og:description"'), desc);
        html = setMeta(html, attrRe('meta name="twitter:description"'), desc);
        html = setMeta(html, attrRe('meta property="og:url"'), url);
        html = setMeta(html, attrRe('link rel="canonical"'), url);
        html = setMeta(html, attrRe('meta property="og:image"'), image);
        html = setMeta(html, attrRe('meta name="twitter:image"'), image);
        html = setMeta(html, attrRe('meta property="og:image:alt"'), alt);
        html = html.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">');
        const company = {
          '@type': 'Organization', name: e.company, logo: e.logo ? abs(e.logo) : undefined, telephone: e.phone, email: e.email, url: e.website,
          sameAs: [e.facebook, e.tiktok].filter(Boolean), address: { '@type': 'PostalAddress', addressLocality: e.place, addressCountry: 'ML' },
          founder: { '@type': 'Person', name: D.properName(e.name) },
        };
        html = html.replace('</head>', `  ${ld([
          { '@type': 'Article', '@id': `${url}#article`, headline: e.headline || title, description: desc, image: [image, abs(e.photo)], inLanguage: 'fr', url, mainEntityOfPage: url, author: ORG, publisher: ORG, about: company, ...(e.year ? { datePublished: String(e.year) } : {}) },
          crumbs([['Accueil', `${SITE}/`], ['Pour les entrepreneurs', `${SITE}/pour-les-entrepreneurs.html`], [e.company, url]]),
        ])}\n</head>`);
        writeFileSync(resolve(ROOT, `dist/histoire-${slug}.html`), html);
        urls.push([url, lastmod(['src/js/data.js', 'histoire.html']), 'yearly', '0.6']);
      }

      writeFileSync(resolve(ROOT, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([loc, mod, freq, pr]) => `  <url><loc>${loc}</loc><lastmod>${mod}</lastmod><changefreq>${freq}</changefreq><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
    },
  };
}
