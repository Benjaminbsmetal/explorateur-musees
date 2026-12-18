# La boucle for...of : un tableau, des objets, un formulaire

**Durée** : 30 minutes.
**But** : parcourir trois sortes de données avec la même boucle : un tableau de noms,
un tableau d'objets, les champs d'un formulaire.
Les parties 1 et 2 s'écrivent dans `logic.js` (des tests les vérifient) ;
la partie 3 dans `logic.js`, puis dans `app.js`, pour la page.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/semaine-09/soutien/` (remplacez 09 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/semaine-09/soutien/js-for-of-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests : `node --test logic.test.js`

**Vous devez voir** : `fail 5`. C'est normal : rien n'est encore écrit.

## Le rappel : for...of sur un tableau

`for (const element of tableau)` exécute le bloc une fois **par élément**,
dans l'ordre ; à chaque tour, `element` vaut l'élément suivant.

```js
// Les nombres de visiteurs de trois jours
const visitors = [120, 80, 45];
// let : le total va changer à chaque tour
let total = 0;
// Un tour par nombre du tableau
for (const count of visitors) {
  // On ajoute le nombre de ce tour
  total = total + count;
}
// Après la boucle : 245
console.log(total);
```

Avant la boucle : on prépare (`let total = 0`). Dans la boucle : on traite
**un** élément. Après la boucle : on utilise le résultat.

## Partie 1 — Un tableau de noms

Dans `logic.js`, `countLongNames(names, minLength)` renvoie le nombre de noms
qui ont au moins `minLength` lettres (`name.length`).
Par exemple, `countLongNames(['Brest', 'Ouessant', 'Vannes'], 6)` renvoie `2`.

**Vous devez voir** : les deux tests « partie 1 » au vert.

## Partie 2 — Un tableau d'objets

Les visites de la semaine sont rangées dans un **tableau d'objets** (semaine 7) :
chaque objet a un jour (`day`) et un nombre de visites (`visits`).

```js
const days = [
  { day: 'lundi', visits: 120 },
  { day: 'mardi', visits: 80 },
];
```

La boucle est la même que dans le rappel : à chaque tour, la variable vaut
**un objet** du tableau ; on lit sa propriété avec un point.

```js
// Un tour par objet du tableau
for (const entry of days) {
  // entry vaut un objet : on lit son nombre de visites
  console.log(entry.visits);
}
```

Dans `logic.js`, `totalVisits(days)` renvoie la somme des `visits` de tous les objets.
Par exemple, avec les trois jours `lundi` (120), `mardi` (80) et `mercredi` (45),
elle renvoie `245` ; un tableau vide `[]` renvoie `0`.

**Vous devez voir** : les deux tests « partie 2 » au vert.

## Partie 3 — Les champs d'un formulaire

Dans `logic.js`, `emptyFieldNames(fields)` reçoit un tableau d'objets
`{ name, value }` et renvoie le tableau des `name` dont la `value` est vide (`''`).
Par exemple, avec `[{ name: 'musee', value: 'Port-musée' }, { name: 'ville', value: '' }]`,
elle renvoie `['ville']`.

Puis, dans `app.js` (ouvrez `index.html` avec Live Preview) : le tableau `inputs`
des trois champs est déjà écrit. Dans l'écouteur `submit`, sous `event.preventDefault()` :

1. créez un tableau vide `fields` ;
2. parcourez `inputs` avec `for...of` : à chaque tour, ajoutez à `fields`
   l'objet `{ name: input.name, value: input.value }` (`push`) ;
3. appelez `emptyFieldNames(fields)` ; s'il manque des champs, écrivez dans `#message`
   « Champs vides : » suivi des noms (`join(', ')`) ; sinon, « Formulaire complet ».

**Vous devez voir** : formulaire vide, « Champs vides : musee, ville, annee » ;
les trois champs remplis, « Formulaire complet ».

**Réussi si** : `node --test logic.test.js` affiche `fail 0`, et la page
affiche les deux messages.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 09 par le numéro de la semaine en cours) :

```bash
git status
git add semaine-09/soutien/js-for-of-1
git commit -m "Ajoute les boucles for...of"
git push
```

## Aides

1. **Le cours** : semaine 3, [les tableaux et la boucle for...of](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s03-fondamentaux-js-2/mardi.html) ;
   semaine 8, [valider un formulaire](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/jeudi-matin.html#apport-validation).
2. **L'IA** : CS50.ai. Demandez ce que vaut la variable de la boucle
   à chaque tour, pas le code des fonctions.
3. **MDN** : [for...of](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...of),
   [travailler avec les objets](https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/Object_basics).
