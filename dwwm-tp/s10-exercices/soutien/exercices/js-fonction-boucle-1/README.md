# Une boucle dans une fonction, puis return

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : calculer un résultat avec une boucle, à l'intérieur d'une fonction,
puis le renvoyer avec `return`, **après** la boucle.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/js-fonction-boucle-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : `fail 4`. C'est normal : rien n'est encore écrit.

## Le rappel : avant, pendant, après la boucle

Une fonction qui calcule avec une boucle a toujours trois moments :

1. **Avant la boucle** : on prépare le résultat (`let total = 0`).
2. **Dans la boucle** : on le met à jour, un tour à la fois.
3. **Après la boucle** : on le renvoie (`return total`).

**L'erreur fréquente** : écrire `return` **dans** la boucle. La fonction
s'arrête au premier tour et renvoie un résultat trop petit
(le test affiche par exemple `actual: 1`, `expected: 10`).
La correction : déplacer `return` sous l'accolade fermante de la boucle.

## Partie 1 — Trois fonctions, de moins en moins d'aide (20 min)

Toutes les fonctions de la partie 1 s'écrivent dans `partie-1.js`.

### Étape 1 — Le code complet, à taper puis à expliquer

`sumTo(n)` renvoie la somme des nombres de 1 à `n` :
`sumTo(4)` renvoie `1 + 2 + 3 + 4`, donc `10`.
Dans `partie-1.js`, remplacez la fonction `sumTo` par ce code ;
tapez aussi les commentaires.

```js
// La somme des nombres de 1 à n
export function sumTo(n) {
  // Avant la boucle : le total vaut 0
  let total = 0;
  // Un tour par nombre, de 1 à n
  for (let i = 1; i <= n; i++) {
    // On ajoute le nombre de ce tour au total
    total = total + i;
  }
  // Après la boucle : on renvoie le total
  return total;
}
```

Puis répondez à voix haute ou sur une feuille :

1. Pourquoi `let` et pas `const` pour `total` ?
2. Que vaut `total` à la fin de chaque tour, pour `sumTo(4)` ?
3. Que renverrait `sumTo(4)` si la ligne `return total;` était dans la boucle ?

<details>
<summary>Réponses</summary>

1. `total` change à chaque tour : une variable `const` ne peut pas changer.
2. `1`, puis `3`, puis `6`, puis `10`.
3. `1` : la fonction s'arrête au premier tour.

</details>

### Étape 2 — Le même modèle, à trous

`stars(count)` renvoie un texte de `count` étoiles, pour noter un musée :
`stars(3)` renvoie `'***'` ; `stars(0)` renvoie `''`.
La fonction est commencée dans `partie-1.js` : écrivez les trois lignes
marquées `A ECRIRE` (gardez les commentaires).

<details>
<summary>Indice</summary>

C'est le modèle de l'étape 1, avec du texte au lieu d'un nombre :
le texte commence vide (`''`), et on lui ajoute `'*'` à chaque tour, avec `+`.

</details>

### Étape 3 — La consigne seule

Un gardien fait la ronde des salles 1 à `n` et ne vérifie que les salles
**paires**. Écrivez `evenRooms(n)` : elle renvoie le nombre de salles paires
entre 1 et `n`. Par exemple, `evenRooms(7)` renvoie `3` (les salles 2, 4 et 6).

<details>
<summary>Indice</summary>

Un nombre est pair quand le reste de sa division par 2 vaut 0 :
`room % 2 === 0`. Dans la boucle, un `if` ; le compteur n'augmente
que si la salle est paire.

</details>

### Les tests de la partie 1

Lancez `node --test partie-1.test.js`.

**Vous devez voir** : `fail 0`. Sinon, lisez le premier test en rouge :
`expected` est la valeur attendue, `actual` celle que votre fonction a renvoyée.

**Réussi si** : `node --test partie-1.test.js` affiche `fail 0`.

### Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 10 par le numéro de la semaine en cours) :

```bash
git status
git add s10-exercices/soutien/js-fonction-boucle-1
git commit -m "Soutien : fonction, boucle et return, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Un musée accueille `perDay` visiteurs par jour (toujours plus de 0).
Dans `partie-2.js`, écrivez `daysToReach(goal, perDay)` : elle renvoie le
nombre de jours qu'il faut pour atteindre au moins `goal` visiteurs.
Par exemple, `daysToReach(100, 30)` renvoie `4` (30, 60, 90, puis 120) ;
`daysToReach(90, 30)` renvoie `3` ; `daysToReach(0, 30)` renvoie `0`.

<details>
<summary>Indice</summary>

On ne sait pas à l'avance combien de tours faire : c'est une boucle `while`
(semaine 2). Deux variables avant la boucle : le nombre de visiteurs et
le nombre de jours. La boucle tourne **tant que** les visiteurs sont moins
nombreux que `goal`.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : fonction, boucle et return, partie 2"`.

## Aides

1. **Le cours** : semaine 2, [les conditions et les boucles](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s02-fondamentaux-js-1/vendredi.html)
   (« La boucle `while` », puis la boucle `for`) ; semaine 3,
   [les fonctions](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s03-fondamentaux-js-2/lundi.html).
   La fiche « Lire un message d'erreur » du cours, section Node.
2. **L'IA** : CS50.ai. Demandez ce que vaut une variable à chaque tour de boucle,
   pas le code de la fonction.
3. **MDN** : [for](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for),
   [while](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/while),
   [return](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/return).
