# Site web Donilab 2K27

Site vitrine de Donilab, l’incubateur de référence au Mali : 7 pages (Accueil, À propos, Expertise, Programmes, Hubs, Rapport, Contact), animé avec GSAP, défilement fluide Lenis et globe 3D Three.js pour les hubs.

## Démarrer

Il faut [Node.js](https://nodejs.org) 20 ou plus récent.

```bash
npm install      # une seule fois
npm run dev      # aperçu local sur http://localhost:5173
npm run build    # version en ligne dans le dossier dist/
npm run preview  # vérifier la version en ligne
```

Le dossier `dist/` se dépose tel quel chez n’importe quel hébergeur (GitHub Pages, Netlify, Vercel, o2switch...). Les chemins sont relatifs, le site fonctionne aussi dans un sous-dossier.

## Où modifier quoi

| Je veux changer... | Fichier |
| --- | --- |
| Le texte d’une page | `index.html`, `a-propos.html`, `expertise.html`... |
| Le menu ou le pied de page | `src/partials/header.html`, `src/partials/footer.html` |
| Les listes (équipe, programmes, hubs, entrepreneurs, chiffres, FAQ) | `src/js/data.js` |
| Les couleurs, polices, espacements | `src/styles/base.css` (variables en haut du fichier) |
| Les icônes animées | `src/js/icons.js` et `src/styles/icons.css` |
| Les animations au défilement | `src/js/motion.js` |
| Le globe des hubs | `src/js/globe.js` |
| Les photos | `public/img/` |

Dans le HTML, `<i data-icon="globe"></i>` insère une icône animée (ajoutez `data-tone="light"` sur fond bleu) et `<!-- @include header -->` insère un bloc partagé.

## Règles de marque

- Couleurs : bleu `#1F5EA8`, vert `#94B521`, bleu nuit `#0E2C52`, encre `#0F1E33`, ardoise `#4B5B70`, brume `#EEF3FA`, ciel `#C9DAEE`.
- Titres en Dax Bold (voir `public/fonts/README.md`), textes en Montserrat.
- Dégradés uniquement sur les icônes, aplats partout ailleurs.
- Aucune ligne décorative (filets, soulignements, contours de cartes).

## À compléter avant la mise en ligne

- Adresse et contact du hub de Cotonou (`src/js/data.js`).
- Liens des réseaux sociaux (`src/partials/footer.html`).
- Envoi du formulaire de contact (`src/js/pages/contact.js`, voir le commentaire TODO).
- Fichiers PDF des rapports d’activité (`src/js/pages/rapport.js`).
- Fichier web de la police Dax.

## Accessibilité

Les animations s’arrêtent si le visiteur a activé « réduire les animations » dans son système. Le menu, le carrousel et les onglets se pilotent au clavier.
