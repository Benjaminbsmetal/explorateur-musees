# Outils : VS Code, le terminal, les tests et les messages d'erreur

Quatre gestes à faire à chaque exercice, toujours dans cet ordre.

## 1. Ouvrir le dossier de l'exercice dans VS Code

Ouvrez toujours **le dossier** de l'exercice, pas un fichier seul :
VS Code et le terminal travaillent alors au bon endroit.

1. Dans le terminal (Git Bash sous Windows), allez dans le dossier :
   `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/nom-de-l-exercice`
   (remplacez 10 par le numéro de la semaine en cours).
2. Ouvrez-le dans VS Code : `code .` (le point veut dire « ce dossier-ci »).
3. Si la commande `code` est inconnue : ouvrez VS Code, puis
   *Fichier* > *Ouvrir le dossier…*, et choisissez le dossier de l'exercice.

**Vous devez voir** : dans l'explorateur, à gauche, les fichiers de
l'exercice (`README.md`, les fichiers `.js`…), et le nom du dossier en haut.

## 2. Le terminal intégré

Le terminal intégré s'ouvre **dans** VS Code, déjà placé dans le dossier
ouvert.

1. Menu *Terminal* > *Nouveau terminal* (en anglais : *Terminal* > *New Terminal*).
2. Sous Windows, vérifiez qu'il s'agit de Git Bash : son nom est écrit en haut
   à droite du terminal. Sinon, choisissez *Git Bash* dans la petite flèche à
   côté du `+`.
3. Vérifiez où vous êtes : `pwd` affiche le chemin du dossier ; `ls` liste
   ses fichiers.

**Vous devez voir** : une invite qui se termine par le nom du dossier,
puis `$`.

## 3. Lancer les tests

1. Dans le terminal intégré, toujours avec le nom du fichier de tests :
   `node --test partie-1.test.js`
2. Lisez la fin du résultat : `pass` (les tests réussis) et `fail` (les tests
   échoués).
3. **Enregistrez** vos fichiers avant de relancer (Ctrl+S, ou Cmd+S sur Mac) :
   un fichier non enregistré a un rond blanc sur son onglet, et les tests lisent
   l'ancienne version.

**Vous devez voir** : `fail 0` quand tout est bon.

## 4. Lire un message d'erreur

Lisez le message **en entier**, du haut vers le bas, puis dans cet ordre :

1. **Le type** : le premier mot important (`TypeError`, `SyntaxError`,
   `AssertionError`…).
2. **Le message** : la phrase qui suit, mot par mot.
3. **L'endroit** : le fichier et la ligne (`partie-1.js:12`).
4. **Corrigez une seule chose**, enregistrez, relancez.

Un test rouge montre deux valeurs :

```text
✖ etape 1 : 2 adultes et 3 enfants paient 25 euros
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  -1 !== 25

      at TestContext.<anonymous> (file:///…/partie-1.test.js:7:10)
  …
    actual: -1,
    expected: 25,
```

- `✖` puis le nom du test : **quel** test échoue ;
- `actual` : ce que **votre** fonction a renvoyé ;
- `expected` : ce qu'elle **devrait** renvoyer ;
- `partie-1.test.js:7` : la ligne du test (pas de votre code) qui a échoué.
- `undefined` : la fonction ne renvoie rien ; il manque souvent un `return`.
- `is not a function` : le nom ou l'`export` de la fonction ne correspond pas.

Ensuite, si vous bloquez encore : cherchez le message dans la fiche
« Lire un message d'erreur » du cours, puis demandez une explication
(pas le code) à CS50.ai, puis au formateur.

**À retenir** : le dossier entier dans VS Code ; le terminal intégré ;
`node --test` avec le nom du fichier ; un message se lit en entier,
du type à l'endroit.
