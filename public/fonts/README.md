# Polices

Les titres utilisent **Dax Bold**, la police de la marque Donilab.

Dax est une police sous licence : elle n'est pas incluse dans ce dépôt.
Tant qu'elle n'est pas ajoutée, le site affiche Dax si elle est installée
sur l'ordinateur du visiteur, sinon **Fira Sans Condensed** (Google Fonts).

Pour l'activer pour tous les visiteurs :

1. Déposez le fichier web sous licence ici : `public/fonts/Dax-Bold.woff2`
2. Dans `src/styles/base.css`, complétez la règle `@font-face` :
   `src: local('Dax Bold'), url('/fonts/Dax-Bold.woff2') format('woff2');`
