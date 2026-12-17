# US-7, rattrapage de l'étape 3 : les lignes à recopier dans votre `app.js`

Ne remplacez pas votre `app.js` : il contient votre recherche, votre détail et vos tâches. Recopiez ces lignes,
en les tapant, aux endroits indiqués.

1. Sous les autres lignes `import`, en haut du fichier :

   ```js
   // favorites.js relit les favoris enregistrés (US-7)
   import { FAVORITES_KEY, readFavorites } from './favorites.js';
   ```

2. À la place de la ligne `let favorites = [];` :

   ```js
   // US-7 : au chargement, les favoris enregistrés
   let favorites = readFavorites(localStorage.getItem(FAVORITES_KEY));
   ```

Vous devez voir : la page s'ouvre comme avant, sans erreur dans la console (F12).
