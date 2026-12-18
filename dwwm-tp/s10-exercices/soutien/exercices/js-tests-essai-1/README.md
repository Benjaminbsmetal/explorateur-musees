# Les tests ou essai.js : lequel, et quand ?

**Durée** : 20 minutes.
**But** : savoir quand lancer les tests, et quand écrire un fichier d'essai.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/semaine-09/soutien/` (remplacez 09 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/semaine-09/soutien/js-tests-essai-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).

## Deux outils, deux rôles

| | Les tests | Le fichier d'essai |
|---|---|---|
| La commande | `node --test prix.test.js` | `node essai.js` |
| Qui l'écrit | le formateur : il est fourni | vous |
| On le modifie ? | jamais | autant que vous voulez |
| Ce qu'il dit | vert ou rouge : la fonction fait-elle ce que demande la consigne ? | ce que vaut une valeur, quand vous l'affichez avec `console.log` |
| Quand | au début (pour voir ce qui est attendu), puis après chaque modification, et à la fin | quand un test est rouge et que vous ne comprenez pas pourquoi, ou pour essayer une idée |

Les tests vérifient ; le fichier d'essai sert à **regarder**.

## Les étapes

`prix.js` contient la fonction `ticketPrice(age)`, qui donne le prix d'un billet de musée :

- moins de 12 ans : `0` (gratuit) ;
- 65 ans et plus : `4` ;
- tous les autres : `8`.

La fonction contient deux erreurs.

1. **Lancez les tests** : `node --test prix.test.js`.
   **Vous devez voir** : `fail 2`. Lisez le nom de chaque test rouge, puis les lignes
   `expected` (attendu) et `actual` (obtenu).
2. **Regardez avec le fichier d'essai** : créez `essai.js` en ligne de commande
   (`touch essai.js`), puis écrivez-y :

   ```js
   // La fonction à essayer
   import { ticketPrice } from './prix.js';

   // Un enfant de 11 ans, puis de 12 ans
   console.log(11, ticketPrice(11));
   console.log(12, ticketPrice(12));
   ```

   Lancez `node essai.js`, puis ajoutez des lignes pour 64 et 65 ans.
   **Vous devez voir** : les âges qui donnent un prix faux.
3. **Corrigez** `prix.js` : deux signes de comparaison à changer.
4. **Relancez les tests**. **Vous devez voir** : `fail 0`.
5. **Répondez** dans `reponses.md`, en une phrase chacune, avec vos mots.

**Réussi si** : `node --test prix.test.js` affiche `fail 0`, et `reponses.md`
a ses trois réponses.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 09 par le numéro de la semaine en cours) :

```bash
git status
git add semaine-09/soutien/js-tests-essai-1
git commit -m "Ajoute le fichier essai.js et corrige prix.js"
git push
```

## Aides

1. **Le cours** : semaine 2, [premiers pas en JavaScript avec Node](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s02-fondamentaux-js-1/mardi.html) (`essai.js`, `node --test`).
2. **L'IA** : CS50.ai. Collez la sortie d'un test rouge et demandez
   comment la lire, pas la correction.
3. **MDN** : [l'opérateur <](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Less_than),
   [l'opérateur >=](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal).
