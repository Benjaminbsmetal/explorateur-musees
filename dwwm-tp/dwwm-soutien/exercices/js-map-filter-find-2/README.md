# Choisir la méthode : map, filter, ou les deux à la suite

**Durée** : 25 minutes.
**But** : choisir vous-même entre `map` et `filter`, les enchaîner,
et renvoyer un nouveau tableau sans jamais modifier le tableau reçu.

Faites d'abord `js-map-filter-find-1`. Fiche : `fiches/rappel-map-filter-find.md`.

## Préparer

1. Copiez ce dossier dans `~/dwwm/dwwm-tp/s11-exercices/soutien/`
   (remplacez 11 par le numéro de la semaine en cours).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-map-filter-find-2`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests : `npx vitest run logic.test.js`

**Vous devez voir** : `Tests  5 failed (5)`. C'est normal.

`data.js` contient les six mêmes oeuvres que dans l'exercice 1.

## Les trois fonctions, dans logic.js

La consigne de chaque fonction est en commentaire au-dessus d'elle.
Pour chaque ligne que vous tapez, écrivez au-dessus un commentaire qui dit ce qu'elle fait.

### 1. titlesInRoom(works, room)

Les titres des oeuvres d'une salle : `['Montre de poche', 'Chronomètre']`
pour `'Montres'`, `[]` pour une salle sans oeuvre.

<details>
<summary>Indice 1 — l'idée</summary>

Deux étapes : d'abord garder les oeuvres de la salle, puis, dans ce
nouveau tableau, ne garder que leur titre.

</details>

<details>
<summary>Indice 2 — le squelette</summary>

```js
export function titlesInRoom(works, room) {
  // filter : garder les oeuvres dont la salle vaut room
  // puis map, sur le tableau obtenu : garder le titre de chaque oeuvre
  // renvoyer le resultat
}
```

</details>

<details>
<summary>Indice 3 — la réponse, moins une ligne</summary>

```js
export function titlesInRoom(works, room) {
  const inRoom = works.filter((work) => work.room === room);
  // A ECRIRE : la ligne qui renvoie les titres de inRoom (map)
}
```

</details>

### 2. availableWorks(works)

Les oeuvres qui ne sont pas prêtées : celles dont `onLoan` vaut `false`
(les objets entiers).

### 3. lendWork(works, id)

Un **nouveau** tableau, où l'oeuvre qui a cet identifiant est devenue prêtée.
Le tableau reçu et ses objets ne doivent pas changer : pour l'oeuvre choisie,
créez un nouvel objet avec le spread, `{ ...work, onLoan: true }` ;
les autres oeuvres restent telles quelles.

<details>
<summary>Indice</summary>

Six oeuvres reçues, six oeuvres renvoyées : c'est `map`. Dans la fonction
fléchée, un `if` (ou une condition `? :`) choisit entre le nouvel objet et `work`.

</details>

## Vérifier

**Réussi si** : `npx vitest run logic.test.js` affiche `Tests  5 passed (5)`.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` :

```bash
git status
git add s11-exercices/soutien/js-map-filter-find-2
git commit -m "Soutien : map et filter a la suite"
git push
```

## Aides

1. **Le cours** : semaine 7,
   [callback et map](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/lundi-apres-midi.html#apport-map),
   [filter et find](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-matin.html#apport-filter).
2. **L'IA** : CS50.ai. Demandez pourquoi le tableau reçu ne doit pas changer,
   pas le code des fonctions.
3. **MDN** : [syntaxe de décomposition (spread)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Spread_syntax).
