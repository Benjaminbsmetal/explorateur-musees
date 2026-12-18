# Lancer les tests Vitest et lire leur résultat

**Durée** : 15 minutes.
**But** : lancer un fichier de tests, puis lire dans la sortie de Vitest
combien de tests échouent, lequel, ce qui était attendu et ce qui a été reçu.

Fiche à garder ouverte : `fiches/rappel-vitest.md` (dans `dwwm-soutien`).

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s11-exercices/soutien/` (remplacez 11 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-vitest-lire-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez le terminal intégré : menu *Terminal* > *Nouveau terminal*
   (Git Bash sous Windows).

**Vous devez voir** : dans l'explorateur, `logic.js`, `logic.test.js`, `reponses.md`
et `vitest.config.js`.

Vous écrivez vos réponses dans `reponses.md`, au fur et à mesure.

## Étape 1 — Un nom de fichier mal tapé (2 min)

Lancez, avec la faute de frappe : `npx vitest run logik`

**Vous devez voir** :

```text
No test files found, exiting with code 1

filter: logik
```

Vitest garde seulement les fichiers de tests dont le chemin **contient** le mot
donné après `run`. Aucun ne contient `logik` : aucun test n'a tourné.
Répondez à la question 1 de `reponses.md`.

## Étape 2 — Le résumé, à la fin (3 min)

Lancez : `npx vitest run logic.test.js`

Descendez tout en bas de la sortie. **Vous devez voir** :

```text
 Test Files  1 failed (1)
      Tests  3 failed (3)
```

`Test Files` compte les fichiers de tests, `Tests` compte les tests.
Répondez à la question 2.

## Étape 3 — Le détail d'un échec (5 min)

Remontez jusqu'au premier bloc `FAIL` :

```text
 FAIL  logic.test.js > roomSign : la salle 1
AssertionError: expected 'salle 1' to be 'Salle 1' // Object.is equality

Expected: "Salle 1"
Received: "salle 1"

 ❯ logic.test.js:6:23
```

Dans l'ordre :

1. `FAIL` : le fichier, puis le **nom du test** (après `>`).
2. `Expected` : ce que le test **attendait**.
3. `Received` : ce que votre fonction a **renvoyé**.
4. `logic.test.js:6:23` : la ligne du test (6), marquée plus bas par `^`.

Répondez aux questions 3 à 5.

## Étape 4 — Corriger (3 min)

Comparez `Expected` et `Received` lettre par lettre, puis corrigez `logic.js`.
Ne modifiez jamais `logic.test.js` : c'est la consigne.

Relancez : `npx vitest run logic.test.js`

**Réussi si** : la fin de la sortie affiche `Tests  3 passed (3)`, et les cinq
réponses de `reponses.md` sont écrites.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 11 par le numéro de la semaine en cours) :

```bash
git status
git add s11-exercices/soutien/js-vitest-lire-1
git commit -m "Soutien : lancer et lire les tests Vitest"
git push
```

## Aides

1. **Le cours** : semaine 10, lundi matin,
   [les tests se lancent avec Vitest](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s10-qualite-seo-rgpd/lundi-matin.html) ;
   la fiche « Lire un message d'erreur », [section Vitest](https://kevinbdx35.github.io/dwwm-2026-2027/ressources/fiche-erreurs.html#vitest-semaine-10).
2. **L'IA** : CS50.ai. Collez-lui le message du test en rouge et demandez ce qu'il
   veut dire, pas le code qui le corrige.
3. **La documentation de Vitest** (en anglais) : [expect, toBe et toEqual](https://vitest.dev/api/expect).
