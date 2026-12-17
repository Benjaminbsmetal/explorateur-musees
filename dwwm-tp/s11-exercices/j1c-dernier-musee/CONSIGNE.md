# Palier 1 : entraînement — Le dernier musée consulté (la consigne seule)

Cette fois, on enregistre un **objet**, pas un tableau. `index.html`, `style.css` et l'affichage d'`app.js` sont
fournis. Vous créez `logic.js`, puis vous écrivez les lignes de la notion, sans modèle.

1. Dans ce dossier, créez `logic.js` (en ligne de commande : `touch logic.js`).
2. `logic.js` : exportez deux fonctions.
   - `lastVisit(museum)` renvoie l'objet `{ id, name }` : `id` est le champ `Identifiant` du musée, `name` son
     champ `Nom_officiel`.
   - `readLast(text)` reçoit ce que renvoie `localStorage.getItem` : pour `null`, elle renvoie `null` ; sinon,
     l'objet obtenu avec `JSON.parse(text)`.
3. Depuis `s11-exercices` : `npx vitest run j1c-dernier-musee.test.js`.
4. `app.js` : importez `lastVisit` et `readLast` depuis `./logic.js` (la ligne `import`, sous celle des musées) ; au chargement, `last` reçoit le dernier musée enregistré sous la clé `KEY` (avec `readLast`) ;
   dans `choose(museum)`, `last` reçoit `lastVisit(museum)`, puis il est enregistré sous la clé `KEY`
   (avec `JSON.stringify`).
5. `index.html` : ajoutez la classe `dernier` au paragraphe `#resume`. `style.css` : écrivez la classe
   `.dernier` (un trait de 4 px à gauche, un peu d'espace intérieur à gauche).
6. Ouvrez `index.html` avec Live Preview. Cliquez sur « musée de Dinan », puis rechargez la page.

Réussi si : `Tests  3 passed`, et après un clic sur « musée de Dinan » et un rechargement, la page affiche
« Dernier musée consulté : musée de Dinan (M0194) », avec un trait à gauche.
