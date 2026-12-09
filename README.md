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

## Gérer le contenu sans code (CMS)

L’éditeur est à l’adresse `/admin` du site (ex. https://donilab.vercel.app/admin). Il modifie :
programmes, événements, études, rapports, chiffres clés, témoignages, FAQ et équipe.
Ces contenus sont dans `src/content/` (un fichier JSON par programme, événement ou étude).

- Chaque enregistrement crée un commit sur `main`, puis Vercel republie le site en 1 à 2 minutes.
- Les photos envoyées sont converties en WebP automatiquement.
- Un événement passe tout seul de « À venir » à « Derniers événements » le lendemain de sa date de début.
- Pour se connecter, il faut un compte GitHub ayant accès au dépôt (Settings → Collaborators).

Configuration de la connexion GitHub (une seule fois) :
1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   Homepage URL : `https://donilab.vercel.app` ; Authorization callback URL : `https://donilab.vercel.app/api/callback`.
2. Copier le Client ID et générer un Client secret.
3. Vercel → projet → Settings → Environment Variables : `GITHUB_CLIENT_ID` et `GITHUB_CLIENT_SECRET`, puis redéployer.
4. En cas de changement de nom de domaine, mettre à jour la callback URL de l’application OAuth.

Les fichiers de l’éditeur : `public/admin/config.yml` (champs), `api/auth.js` et `api/callback.js` (connexion).
