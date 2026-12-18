# Le test comme consigne : écrire la fonction que les tests décrivent

**Durée** : 25 minutes.
**But** : lire un fichier de tests pour savoir ce qu'une fonction doit faire,
puis l'écrire jusqu'à ce que tous les tests passent.

Faites d'abord `js-vitest-lire-1` et `js-vitest-lire-2`.
Cet exercice ne donne que les tests : c'est l'objectif à atteindre, pas une obligation.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s11-exercices/soutien/` (remplacez 11 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-vitest-lire-3`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez le terminal intégré : menu *Terminal* > *Nouveau terminal*
   (Git Bash sous Windows).
5. Lancez : `npx vitest run logic.test.js`

**Vous devez voir** : `Tests  4 failed (4)`. C'est normal.

## Étape 1 — Lire les tests avant d'écrire (10 min)

Ouvrez `logic.test.js`. Chaque test a la même forme :

```js
test('le nom du test', () => {
  expect(ce que la fonction renvoie).toBe(ce qui est attendu);
});
```

Pour chaque test, écrivez dans `reponses.md` ce que reçoit `roomSummary`
et ce qu'elle doit renvoyer. Puis écrivez la consigne de la fonction,
avec vos mots, en trois phrases au plus.

## Étape 2 — Écrire la fonction (15 min)

Écrivez `roomSummary(room)` dans `logic.js`. Relancez les tests après chaque
modification, et lisez le premier test en rouge (`Expected`, `Received`).

**Réussi si** : `npx vitest run logic.test.js` affiche `Tests  4 passed (4)`, sans
avoir modifié `logic.test.js`, et `reponses.md` contient votre consigne.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` :

```bash
git status
git add s11-exercices/soutien/js-vitest-lire-3
git commit -m "Soutien : le test comme consigne"
git push
```

## Aides

1. **Le cours** : semaine 10, lundi matin,
   [les tests se lancent avec Vitest](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s10-qualite-seo-rgpd/lundi-matin.html) ;
   la fiche « Lire un message d'erreur », [section Vitest](https://kevinbdx35.github.io/dwwm-2026-2027/ressources/fiche-erreurs.html#vitest-semaine-10).
2. **L'IA** : CS50.ai. Collez-lui le message du test en rouge et demandez ce qu'il
   veut dire, pas le code qui le corrige.
3. **La documentation de Vitest** (en anglais) : [expect, toBe et toEqual](https://vitest.dev/api/expect).
