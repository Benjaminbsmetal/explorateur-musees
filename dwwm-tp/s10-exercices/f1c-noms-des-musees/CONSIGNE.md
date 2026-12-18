# Palier 1 : entraînement — Les noms des musées (la consigne seule)

`index.html` et `style.css` sont fournis, `app.js` ne contient qu'un commentaire. Vous créez `logic.js`, puis vous écrivez les deux fichiers, sans modèle.

1. Dans ce dossier, créez `logic.js` (en ligne de commande : `touch logic.js`).
2. `logic.js` : exportez une fonction `async` `loadNames(url)`. Elle demande l'adresse `url` avec `fetch` ;
   si la réponse n'est pas ok, elle renvoie `null` ; sinon, elle renvoie le nom de chaque musée
   (le champ `Nom_officiel` de chaque élément du tableau `data`).
3. Depuis `s10-exercices` : `npx vitest run f1c-noms-des-musees.test.js`.
4. `app.js` : importez `loadNames`, attendez `loadNames('../data/musees-bretagne.json')`.
   Si le résultat vaut `null`, affichez « Les noms n'ont pas pu être chargés. » dans `#message` et montrez-le.
   Sinon, écrivez « 34 noms » dans `#resume`, puis un `<li>` par nom dans `#liste`.
5. Ouvrez `index.html` avec Live Preview.

Réussi si : `Tests  3 passed`, et la page affiche « 34 noms », puis 34 lignes, la première « musée de Dinan ».
