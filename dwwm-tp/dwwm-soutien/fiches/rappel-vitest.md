# Rappel : lancer et lire les tests Vitest

## Lancer

1. Dans le terminal intégré de VS Code (Git Bash sous Windows), placez-vous
   dans le dossier qui contient le fichier de tests : `pwd` pour vérifier, `ls` pour le voir.
2. Lancez **un** fichier de tests, avec son nom : `npx vitest run logic.test.js`
3. Relancez la même commande après chaque modification : flèche du haut, puis Entrée.

Le mot après `run` est un filtre : Vitest lance les fichiers de tests dont le
chemin **contient** ce mot.

## Lire, en trois endroits

1. **En haut**, la liste des tests : `✓` réussi, `×` échoué.
2. **En bas**, le résumé :

   ```text
    Test Files  1 failed (1)
         Tests  1 failed | 2 passed (3)
   ```

   Ici : 3 tests, 1 en échec, 2 réussis. Le but : `Tests  3 passed (3)`.
3. **Au milieu**, un bloc `FAIL` par test en échec :

   ```text
    FAIL  logic.test.js > roomSign : la salle 1
   AssertionError: expected 'salle 1' to be 'Salle 1' // Object.is equality

   Expected: "Salle 1"
   Received: "salle 1"

    ❯ logic.test.js:6:23
   ```

   - après `FAIL` : le fichier, puis le nom du test ;
   - `Expected` : ce que le test **attendait** ; `Received` : ce que votre code a **renvoyé** ;
   - `logic.test.js:6:23` : la ligne du test (6), montrée plus bas avec `^`.

Commencez toujours par le **premier** bloc `FAIL` : une seule erreur en fait
souvent échouer plusieurs.

## toBe ou toEqual ?

- `toBe` : la même valeur, comme `===` (un texte, un nombre, `true`, `undefined`).
- `toEqual` : le même **contenu**, pour un tableau ou un objet. En cas d'échec,
  les lignes `-` sont attendues, les lignes `+` reçues :

  ```text
  - Expected
  + Received

    [
  -   "Lanternes",
  -   "Cartes",
  +   "Tempêtes",
    ]
  ```

## Les messages fréquents

| Ce que vous voyez | La cause | Quoi faire |
|---|---|---|
| `No test files found, exiting with code 1` | aucun fichier de tests ne contient le mot donné | vérifiez le nom après `run`, et le dossier (`pwd`, `ls`) |
| `TypeError: nomDeLaFonction is not a function` | la fonction n'est pas exportée, ou son nom est mal écrit | comparez l'`import` du test et l'`export` de `logic.js`, lettre par lettre |
| `Error: Cannot find module './logic.js'` | le fichier n'existe pas à cet endroit | vérifiez le nom du fichier, le dossier, et `.js` |
| `Need to install the following packages` | Vitest n'est pas installé au-dessus de ce dossier | répondez `n`, puis lancez `npm install` dans le dossier de la semaine (`s11-exercices`) |

**À ne jamais faire** : modifier le fichier de tests pour qu'il passe.
Le test est la consigne : c'est le code qui doit changer.
