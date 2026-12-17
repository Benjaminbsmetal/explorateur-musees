# Page blanche — La ville d'un musée

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.

1. Dans ce dossier, créez le fichier `ville.js` (en ligne de commande : `touch ville.js`).
2. Écrivez et exportez la fonction `async` `museumCity(id)` :
   - elle importe `loadMuseumOrFail` depuis `../data/museum-db.js` ;
   - elle attend (`await`) le musée `id` et renvoie sa ville (`museum.Ville`) ;
   - si la promesse échoue (identifiant inconnu), elle renvoie le message `'Musée introuvable.'` (avec `try` / `catch`).
   Exemple : `await museumCity('M0194')` donne `'Dinan'` ; `await museumCity('M9999')` donne `'Musée introuvable.'`.
3. Depuis le dossier `s11-exercices`, lancez : `npx vitest run page-blanche-lundi.test.js`.

Réussi si : `Tests  3 passed`. Sinon, écrivez sur une feuille ce qui vous a bloqué : c'est ce qu'on regarde à la correction.
