# Garder et trouver : filter et find

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : garder les éléments d'un tableau qui respectent une condition
(`filter`), ou trouver le premier qui la respecte (`find`).

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/js-filter-find-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `data.js` : les cinq expositions d'un musée inventé,
   chacune est un objet `{ title, room, free, month }`. Ne modifiez pas ce fichier.
5. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : `fail 4`. C'est normal : rien n'est encore écrit.

## Le rappel : filter ou find ?

Les deux reçoivent une fonction (souvent fléchée) qui renvoie `true` ou `false`
pour **un** élément.

| | `filter` | `find` |
|---|---|---|
| Ce qu'elle renvoie | un **nouveau tableau** : tous les éléments gardés | **un élément** : le premier trouvé |
| Si rien ne correspond | `[]` (un tableau vide) | `undefined` |

```js
const prices = [3, 12, 8, 20];
// filter : tous les prix de plus de 10, dans un nouveau tableau : [12, 20]
const expensive = prices.filter((price) => price > 10);
// find : le premier prix de plus de 10 : 12
const firstExpensive = prices.find((price) => price > 10);
```

**L'erreur fréquente** : employer `filter` quand on cherche **un** élément.
On reçoit un tableau (`[ { … } ]`), et `result.title` vaut `undefined`.
Pour un seul élément : `find`.

## Partie 1 — Trois fonctions, de moins en moins d'aide (20 min)

Toutes les fonctions s'écrivent dans `logic.js`.

### Étape 1 — Le code complet, à taper puis à expliquer

`freeExhibitions(exhibitions)` renvoie les expositions gratuites.
Dans `logic.js`, remplacez la fonction `freeExhibitions` par ce code ;
tapez aussi les commentaires.

```js
// Les expositions gratuites
export function freeExhibitions(exhibitions) {
  // filter garde les expositions pour lesquelles la fonction renvoie true
  return exhibitions.filter((exhibition) => exhibition.free === true);
}
```

Puis répondez à voix haute ou sur une feuille :

1. Combien de fois la fonction fléchée est-elle appelée, avec `data.js` ?
2. Que vaut `exhibition` au premier appel ?
3. Que renvoie `freeExhibitions` si aucune exposition n'est gratuite ?

<details>
<summary>Réponses</summary>

1. Cinq fois : une par exposition du tableau.
2. Le premier objet : `{ title: 'Cartes du ciel', room: 1, free: true, … }`.
3. Un tableau vide, `[]`.

</details>

### Étape 2 — Le même modèle, à trous

`exhibitionsInRoom(exhibitions, room)` renvoie les expositions de la salle `room`.
Dans `logic.js`, écrivez la ligne marquée `A ECRIRE` : complétez la condition
de la fonction fléchée.

### Étape 3 — La consigne seule

Écrivez `findByTitle(exhibitions, title)` : elle renvoie l'exposition
(l'objet entier) dont le titre vaut `title`, ou `undefined` si aucune
ne porte ce titre.

<details>
<summary>Indice</summary>

Un seul élément cherché : `find`, avec la même forme que `filter`
aux étapes 1 et 2. `find` renvoie déjà `undefined` quand rien ne
correspond : aucun `if` n'est nécessaire.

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
git add s10-exercices/soutien/js-filter-find-1
git commit -m "Soutien : filter et find, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Dans `logic.js`, écrivez les deux dernières fonctions. Choisissez vous-même
`filter` ou `find` :

1. `findInMonth(exhibitions, month)` renvoie la **première** exposition du mois
   `month` (`'Herbiers anciens'` pour `'mars'`), ou `undefined`.
2. `countFree(exhibitions)` renvoie le **nombre** d'expositions gratuites
   (`2` avec `data.js`, `0` pour un tableau vide).

<details>
<summary>Indice — countFree</summary>

Un tableau a une propriété `length` : le nombre de ses éléments.
Gardez d'abord les expositions gratuites, puis demandez la longueur
du tableau obtenu.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : filter et find, partie 2"`.

## Aides

1. **Le cours** : semaine 7, [filter et find](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-matin.html#apport-filter).
   La fiche « Lire un message d'erreur » du cours, section Node.
2. **L'IA** : CS50.ai. Demandez la différence entre ce que renvoient `filter`
   et `find`, pas le code des fonctions.
3. **MDN** : [filter](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/filter),
   [find](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/find).
