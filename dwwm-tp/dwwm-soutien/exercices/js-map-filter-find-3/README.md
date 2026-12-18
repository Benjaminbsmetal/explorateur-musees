# Les étiquettes du musée : find, filter et map, seul

**Durée** : 30 minutes.
**But** : choisir seul la bonne méthode, et prévoir le cas où `find` ne trouve rien.

Faites d'abord `js-map-filter-find-1` et `js-map-filter-find-2`.
Cet exercice ne donne que la consigne : c'est l'objectif à atteindre, pas une obligation.

## Préparer

1. Copiez ce dossier dans `~/dwwm/dwwm-tp/s11-exercices/soutien/`
   (remplacez 11 par le numéro de la semaine en cours).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-map-filter-find-3`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests : `npx vitest run logic.test.js`

**Vous devez voir** : `Tests  4 failed (4)`. C'est normal.

## La consigne

Dans `logic.js`, écrivez :

1. `workLabel(works, id)` : l'étiquette d'une oeuvre, son titre puis sa salle,
   par exemple `'Pendule dorée (salle Salons)'` pour `'O3'` ;
   `'Oeuvre introuvable'` si aucune oeuvre n'a cet identifiant.
2. `roomLabels(works, room)` : les étiquettes des oeuvres d'une salle, avec leur
   hauteur, dans un nouveau tableau :
   `['Horloge de gare - 120 cm', 'Sablier de marin - 20 cm']` pour `'Mécanismes'` ;
   `[]` pour une salle sans oeuvre.

**Réussi si** : `npx vitest run logic.test.js` affiche `Tests  4 passed (4)`.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` :

```bash
git status
git add s11-exercices/soutien/js-map-filter-find-3
git commit -m "Soutien : les etiquettes du musee"
git push
```

## Aides

1. **Le cours** : semaine 7,
   [filter et find](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-matin.html#apport-filter) ;
   la fiche `fiches/rappel-map-filter-find.md`.
2. **L'IA** : CS50.ai. Demandez ce que renvoie `find` quand rien ne correspond,
   et comment le vérifier, pas le code.
3. **MDN** : [find](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/find).
