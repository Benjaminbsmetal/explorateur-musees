# Rappel : map, filter et find

## L'idée

Ces trois méthodes font une boucle à votre place. Vous leur donnez une
fonction (souvent fléchée) qui dit quoi faire pour **un seul** élément.
Aucune ne modifie le tableau sur lequel on l'appelle.

## Laquelle choisir ?

| Je veux… | Méthode | La fonction fléchée renvoie… | Le résultat | Si rien ne correspond |
|---|---|---|---|---|
| transformer **chaque** élément | `map` | la nouvelle valeur | un nouveau tableau, **de même longueur** | (sans objet) |
| **garder** certains éléments | `filter` | `true` (garder) ou `false` | un nouveau tableau, souvent plus court | `[]` |
| **le premier** qui convient | `find` | `true` pour celui que l'on cherche | **un élément** | `undefined` |

## Les trois, sur un exemple

```js
const works = [
  { title: 'Pendule', room: 'Salons', height: 45 },
  { title: 'Montre', room: 'Montres', height: 5 },
  { title: 'Coucou', room: 'Salons', height: 60 },
];

// map : ['Pendule', 'Montre', 'Coucou']
const titles = works.map((work) => work.title);
// filter : les deux objets de la salle Salons
const salons = works.filter((work) => work.room === 'Salons');
// find : l'objet de la Montre
const watch = works.find((work) => work.title === 'Montre');
```

## Les enchaîner

`filter` renvoie un tableau : on peut appeler `map` sur ce tableau, et lire
de gauche à droite.

```js
// Les titres des oeuvres de la salle Salons : ['Pendule', 'Coucou']
const salonTitles = works.filter((work) => work.room === 'Salons').map((work) => work.title);
```

## Changer un élément sans modifier le tableau reçu

`map`, et pour l'élément à changer, un **nouvel** objet avec le spread :

```js
const lent = works.map((work) => (work.title === 'Montre' ? { ...work, onLoan: true } : work));
```

## Les erreurs fréquentes

| Ce que vous voyez | La cause | Quoi faire |
|---|---|---|
| `undefined` en lisant `result.title` | `filter` employé pour chercher **un** élément : on reçoit un tableau | employez `find` |
| un tableau de `undefined` | des accolades dans la fonction fléchée, sans `return` | enlevez les accolades, ou ajoutez `return` |
| `Cannot read properties of undefined` après un `find` | `find` n'a rien trouvé | testez `if (result === undefined)` avant de lire une propriété |
| un tableau de `true` et de `false` | `map` employé à la place de `filter` | pour garder, c'est `filter` |
