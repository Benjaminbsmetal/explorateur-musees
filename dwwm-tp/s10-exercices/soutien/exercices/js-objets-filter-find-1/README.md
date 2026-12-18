# Un tableau d'objets dans une fonction : filter et find

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : écrire des fonctions qui reçoivent un tableau d'objets et renvoient,
selon un critère, **un objet** (`find`) ou **un tableau d'objets** (`filter`).

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/js-objets-filter-find-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `data.js` : les ateliers d'un musée inventé, chacun est un objet
   `{ id, title, day, places, minAge }`. Ne modifiez pas ce fichier.
5. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : `fail 3`. C'est normal : rien n'est encore écrit.

## Le rappel : la fonction reçoit le tableau, renvoie le résultat

Comme dans le `logic.js` du projet n° 1 : la fonction reçoit le tableau
d'objets et le critère en paramètres, et **renvoie** le résultat avec `return`.
Dans la fonction fléchée de `filter` ou de `find`, la variable vaut **un**
objet : on lit sa propriété avec un point.

| On cherche… | Méthode | Elle renvoie | Si rien ne correspond |
|---|---|---|---|
| **un** atelier | `find` | un objet | `undefined` |
| **des** ateliers | `filter` | un nouveau tableau d'objets | `[]` |

**L'erreur fréquente** : oublier `return` devant `workshops.filter(…)`.
La méthode calcule le bon tableau, mais la fonction ne le renvoie pas :
le test affiche `actual: undefined`.

## Partie 1 — Trois fonctions, de moins en moins d'aide (20 min)

Toutes les fonctions s'écrivent dans `logic.js`.

### Étape 1 — Le code complet, à taper puis à expliquer

`findWorkshop(workshops, id)` renvoie l'atelier qui a cet identifiant.
Dans `logic.js`, remplacez la fonction `findWorkshop` par ce code ;
tapez aussi les commentaires.

```js
// L'atelier qui a cet identifiant
export function findWorkshop(workshops, id) {
  // find renvoie le premier atelier dont l'identifiant vaut id
  return workshops.find((workshop) => workshop.id === id);
}
```

Puis répondez à voix haute ou sur une feuille :

1. Que renvoie `findWorkshop(WORKSHOPS, 'A4')` : un objet ou un tableau ?
2. Et `findWorkshop(WORKSHOPS, 'Z9')` ?
3. Comment lire ensuite le titre de l'atelier trouvé ?

<details>
<summary>Réponses</summary>

1. Un objet : `{ id: 'A4', title: 'Monter une horloge', … }`.
2. `undefined` : aucun atelier n'a cet identifiant.
3. Avec un point : `findWorkshop(WORKSHOPS, 'A4').title`.

</details>

### Étape 2 — Le même modèle, à trous

`workshopsOnDay(workshops, day)` renvoie les ateliers du jour `day`
(un tableau). Dans `logic.js`, écrivez la ligne marquée `A ECRIRE`,
sur le modèle de l'étape 1, avec `filter`.

### Étape 3 — La consigne seule

Écrivez `availableWorkshops(workshops)` : elle renvoie les ateliers qui ont
encore des places (`places` plus grand que 0). Avec `data.js` :
`A1`, `A4` et `A5`.

### Les tests de la partie 1

Lancez `node --test partie-1.test.js`.

**Vous devez voir** : `fail 0`. Sinon, lisez le premier test en rouge :
`expected` est la valeur attendue, `actual` celle que votre fonction a renvoyée.

**Réussi si** : `node --test partie-1.test.js` affiche `fail 0`.

### Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 10 par le numéro de la semaine en cours) :

```bash
git status
git add s10-exercices/soutien/js-objets-filter-find-1
git commit -m "Soutien : tableau d'objets, filter et find, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Dans `logic.js`, écrivez les deux dernières fonctions. À vous de choisir
`filter` ou `find` :

1. `workshopsForAge(workshops, age)` renvoie les ateliers ouverts à cet âge :
   ceux dont l'âge minimum (`minAge`) est inférieur ou égal à `age`.
   À 10 ans : `A1`, `A3` et `A5`.
2. `firstAvailableOnDay(workshops, day)` renvoie le **premier** atelier du jour
   `day` qui a encore des places (`A4` pour `'samedi'`), ou `undefined`.

<details>
<summary>Indice — deux conditions</summary>

Deux conditions qui doivent être vraies toutes les deux se relient par `&&` :
`condition1 && condition2`.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : tableau d'objets, filter et find, partie 2"`.

## Aides

1. **Le cours** : semaine 7, [filter et find](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-matin.html#apport-filter)
   et [les objets](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-apres-midi.html#apport-objets) ;
   semaine 8, [séparer la logique et l'affichage](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/mardi-matin.html#apport-logique).
2. **L'IA** : CS50.ai. Demandez si une méthode renvoie un objet ou un tableau,
   pas le code des fonctions.
3. **MDN** : [filter](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/filter),
   [find](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/find).
