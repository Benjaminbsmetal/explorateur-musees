# Parcourir un tableau d'objets avec for...of

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : parcourir un tableau de musées avec `for...of`, dans des fonctions
qui reçoivent le tableau et renvoient un résultat, comme dans le `logic.js`
du projet n° 1.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/js-boucle-tableau-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `data.js` : six musées inventés, chacun est un objet
   `{ id, name, city, visitors }`. Ne modifiez pas ce fichier.
5. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : `fail 4`. C'est normal : rien n'est encore écrit.

## Le rappel : for...of sur un tableau d'objets

`for (const museum of museums)` exécute le bloc une fois **par élément** du
tableau, dans l'ordre. À chaque tour, `museum` vaut **un objet** :
on lit ses propriétés avec un point (`museum.name`, `museum.visitors`).

Comme dans le projet, la fonction reçoit le tableau en paramètre et
**renvoie** un résultat : elle ne touche pas à la page.

**L'erreur fréquente** : écrire `museums.name` au lieu de `museum.name`.
`museums` est le tableau entier : il n'a pas de propriété `name`, et on
obtient `undefined`. Dans la boucle, on lit toujours la variable du tour
(au singulier).

## Partie 1 — Trois fonctions, de moins en moins d'aide (20 min)

Toutes les fonctions s'écrivent dans `logic.js`.

### Étape 1 — Le code complet, à taper puis à expliquer

`museumNames(museums)` renvoie le tableau des noms.
Dans `logic.js`, remplacez la fonction `museumNames` par ce code ;
tapez aussi les commentaires.

```js
// Les noms des musées
export function museumNames(museums) {
  // Avant la boucle : un tableau vide
  const names = [];
  // Un tour par musée du tableau
  for (const museum of museums) {
    // On ajoute le nom de ce musée
    names.push(museum.name);
  }
  // Après la boucle : on renvoie le tableau
  return names;
}
```

Puis répondez à voix haute ou sur une feuille :

1. Que vaut `museum` au premier tour, avec les données de `data.js` ?
2. Que fait `names.push(museum.name)` ?
3. Pourquoi `const names` alors que le tableau change ?

<details>
<summary>Réponses</summary>

1. Le premier objet : `{ id: 'M1', name: 'Musée de la Boussole', … }`.
2. Elle ajoute le nom de ce musée à la fin du tableau `names`.
3. `const` empêche de **remplacer** le tableau par un autre ;
   on peut quand même lui **ajouter** des éléments.

</details>

### Étape 2 — Le même modèle, à trous

`totalVisitors(museums)` renvoie la somme des visiteurs de tous les musées
(`4300` pour les six musées de `data.js`). La fonction est commencée dans
`logic.js` : écrivez les trois lignes marquées `A ECRIRE`
(gardez les commentaires).

### Étape 3 — La consigne seule

Écrivez `museumsInCity(museums, city)` : elle renvoie un **nouveau** tableau,
les musées (les objets entiers) dont la ville vaut `city`.
Par exemple, `museumsInCity(MUSEUMS, 'Kerbriac')` renvoie les musées `M1` et `M3` ;
une ville sans musée renvoie `[]`.

<details>
<summary>Indice</summary>

Le modèle de l'étape 1, avec un `if` dans la boucle :
on n'ajoute le musée que si `museum.city === city`.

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
git add s10-exercices/soutien/js-boucle-tableau-1
git commit -m "Soutien : for...of sur un tableau, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Dans `logic.js`, écrivez les deux dernières fonctions, avec `for...of` :

1. `hasCity(museums, city)` renvoie `true` si au moins un musée est dans
   cette ville, sinon `false`.
2. `visitorsInCity(museums, city)` renvoie la somme des visiteurs des musées
   de cette ville (`1750` pour `'Lanvézec'`, `0` pour une ville sans musée).

<details>
<summary>Indice — hasCity</summary>

Dès qu'un musée correspond, la réponse est connue : `return true` dans le `if`.
Mais `return false` ne s'écrit qu'**après** la boucle : avant la fin du tableau,
on ne peut pas savoir qu'aucun musée ne correspond. Un `else` avec
`return false` dans la boucle s'arrêterait au premier musée.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : for...of sur un tableau, partie 2"`.

## Aides

1. **Le cours** : semaine 3, [les tableaux et la boucle for...of](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s03-fondamentaux-js-2/mardi.html) ;
   semaine 8, [séparer la logique et l'affichage](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/mardi-matin.html#apport-logique).
   La fiche « Lire un message d'erreur » du cours, section Node.
2. **L'IA** : CS50.ai. Demandez ce que vaut la variable de la boucle
   à chaque tour, pas le code des fonctions.
3. **MDN** : [for...of](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...of),
   [push](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push).
