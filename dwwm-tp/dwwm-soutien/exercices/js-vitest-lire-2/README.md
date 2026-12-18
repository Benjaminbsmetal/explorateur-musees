# Lire un tableau en rouge, et « is not a function »

**Durée** : 20 minutes.
**But** : lire la différence entre deux tableaux (`- Expected`, `+ Received`),
et reconnaître le message `is not a function`.

Faites d'abord `js-vitest-lire-1`. Fiche : `fiches/rappel-vitest.md`.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s11-exercices/soutien/` (remplacez 11 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-vitest-lire-2`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez le terminal intégré : menu *Terminal* > *Nouveau terminal*
   (Git Bash sous Windows).
5. Ouvrez `data.js` : les trois salles d'un musée inventé. Ne modifiez pas ce fichier.

Vous écrivez vos réponses dans `reponses.md`, au fur et à mesure.

## Étape 1 — Lancer et compter (2 min)

Lancez : `npx vitest run logic.test.js`

**Vous devez voir**, tout en haut, la liste des tests, chacun marqué `×` (échoué) :

```text
 ❯ logic.test.js (4 tests | 4 failed)
   × openRooms : les noms des deux salles ouvertes
   × openRooms : aucune salle ouverte donne un tableau vide
   × closedCount : une salle fermée
   × closedCount : 0 pour un tableau vide
```

Deux fonctions, quatre tests en rouge : mais il n'y a que **deux** erreurs.

## Étape 2 — Deux tableaux qui diffèrent : toEqual (8 min)

Le premier bloc `FAIL` :

```text
AssertionError: expected [ 'Tempêtes' ] to deeply equal [ 'Lanternes', 'Cartes' ]

- Expected
+ Received

  [
-   "Lanternes",
-   "Cartes",
+   "Tempêtes",
  ]
```

- `toEqual` compare le **contenu** de deux tableaux (ou de deux objets).
- Les lignes qui commencent par `-` sont **attendues** ; celles qui commencent par `+`
  ont été **reçues** ; les lignes sans signe sont les mêmes des deux côtés.

Ici, la fonction a renvoyé la salle fermée au lieu des deux salles ouvertes.
Répondez aux questions 1 et 2, puis corrigez `openRooms` dans `logic.js`.

Relancez : `npx vitest run logic.test.js`.
**Vous devez voir** : `Tests  2 failed | 2 passed (4)`.

## Étape 3 — is not a function (8 min)

Les deux blocs `FAIL` qui restent :

```text
 FAIL  logic.test.js > closedCount : une salle fermée
TypeError: closedCount is not a function
```

Le test importe `closedCount`, mais n'a rien reçu : soit le nom est mal écrit,
soit la fonction n'est pas **exportée**. Comparez la ligne `import` de
`logic.test.js` et la fonction dans `logic.js`.
Répondez à la question 3, puis corrigez `logic.js`.

**Réussi si** : `npx vitest run logic.test.js` affiche `Tests  4 passed (4)`, sans
avoir modifié `logic.test.js`, et les trois réponses de `reponses.md` sont écrites.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` :

```bash
git status
git add s11-exercices/soutien/js-vitest-lire-2
git commit -m "Soutien : lire un tableau en rouge et is not a function"
git push
```

## Aides

1. **Le cours** : semaine 10, lundi matin,
   [les tests se lancent avec Vitest](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s10-qualite-seo-rgpd/lundi-matin.html) ;
   la fiche « Lire un message d'erreur », [section Vitest](https://kevinbdx35.github.io/dwwm-2026-2027/ressources/fiche-erreurs.html#vitest-semaine-10).
2. **L'IA** : CS50.ai. Collez-lui le message du test en rouge et demandez ce qu'il
   veut dire, pas le code qui le corrige.
3. **La documentation de Vitest** (en anglais) : [expect, toBe et toEqual](https://vitest.dev/api/expect).
