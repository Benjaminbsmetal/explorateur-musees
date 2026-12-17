# Page blanche — map et une boucle sur un tableau d'objets

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.
Chaque musée est un objet de la forme `{ name: 'musée de Dinan', city: 'Dinan' }`.

1. Dans ce dossier, créez le fichier `musees.js` (en ligne de commande : `touch musees.js`).
2. Écrivez et exportez deux petites fonctions :
   - `museumLabels(museums)` renvoie un **nouveau** tableau de textes `'nom (ville)'`, un par musée, avec `map` ;
     exemple : `'musée de Dinan (Dinan)'` ;
   - `countInCity(museums, city)` renvoie le nombre de musées de cette ville, avec une boucle `for...of`
     et un compteur (0 s'il n'y en a aucun).
3. Depuis le dossier `s11-exercices`, lancez : `npx vitest run page-blanche-vendredi.test.js`.

Réussi si : `Tests  4 passed`. Sinon, écrivez sur une feuille ce qui vous a bloqué.
