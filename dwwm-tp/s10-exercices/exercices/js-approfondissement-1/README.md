# Le bilan de la semaine de trois musées

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : combiner ce que vous savez déjà (`for...of`, objets, `find`,
`filter`, `map`, `reduce`, `toSorted`, gabarits de chaîne) pour calculer
un bilan, puis réécrire proprement un code qui marche mais qui est mal écrit.
Aucune notion nouvelle : tout a été vu en semaines 3 à 9.

Pas de pas à pas : la consigne, les exemples et les tests suffisent.

> **Autonome**
>
> Vous allez bloquer : c'est voulu, c'est le métier. Méthode : 1. lisez le
> message d'erreur en entier ; 2. cherchez-le dans la fiche « Lire un message
> d'erreur » ; 3. lisez la documentation ; 4. après 15 minutes bloqué sur le
> même point, demandez.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie, ouvrez-la dans VS Code, puis lancez
   `node --test partie-1.test.js`.
3. Lisez `data.js` : les visites d'une semaine dans trois musées inventés,
   une visite par objet `{ museum, city, day, visitors }`.

**Vous devez voir** : `fail 4`.

## Partie 1 — Le bilan (20 min)

Dans `logic.js`, écrivez les trois fonctions. Aucune ne modifie le tableau reçu.

1. `totalsByMuseum(visits)` renvoie un **nouveau tableau** : un objet
   `{ museum, visitors }` par musée, avec le total de ses visiteurs, dans
   l'ordre de sa première visite. Avec `data.js` :
   `[{ museum: 'Moulin des Couleurs', visitors: 180 }, { museum: 'Atelier des Vitraux', visitors: 185 }, { museum: 'Grange aux Horloges', visitors: 130 }]`.
   Un tableau vide donne `[]`.
2. `topMuseums(visits, n)` renvoie les **noms** des `n` musées les plus visités,
   du plus visité au moins visité ; à total égal, dans l'ordre alphabétique.
   `topMuseums(VISITS, 2)` renvoie `['Atelier des Vitraux', 'Moulin des Couleurs']`.
3. `shareOfDay(visits, day)` renvoie la part des visiteurs de la semaine venus
   le jour `day`, en pourcentage arrondi à l'entier le plus proche
   (`Math.round`). Le samedi : `39`. S'il n'y a aucune visite dans la semaine, `0`.

**Réussi si** : `node --test partie-1.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, depuis `~/dwwm/dwwm-tp` (remplacez 10 par le numéro
de la semaine en cours) :

```bash
git status
git add s10-exercices/soutien/js-approfondissement-1
git commit -m "Soutien : bilan de la semaine, partie 1"
git push
```

## Partie 2 — Améliorer un code qui marche (10 min)

`rapport.js` contient `weekReport(visits, city)` : elle renvoie
`'Kerbriac : 185 visiteurs (mardi, samedi)'`, ou `'Aucune visite à Rennes'`.
Elle marche, mais elle est mal écrite : `var`, `==`, deux boucles qui
cherchent deux fois les mêmes visites, des chaînes assemblées avec `+`.

Réécrivez-la, sans changer ce qu'elle renvoie :

1. `const` et `let` à la place de `var` ; `===` à la place de `==` ;
2. les visites de la ville cherchées **une seule fois** ;
3. des gabarits de chaîne à la place des `+`.

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, avec le message `"Soutien : bilan de la semaine, partie 2"`.

## Aides

1. **Le cours** : semaine 7, [filter et find](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-matin.html#apport-filter),
   [les objets](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-apres-midi.html#apport-objets)
   et la [fiche de révision](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/revision.html) ;
   semaine 9, le tri des musées (`toSorted`, `localeCompare`) dans la
   [fiche de révision](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s09-asynchrone-api/revision.html).
2. **L'IA** : CS50.ai. Demandez une explication d'une méthode ou d'un
   message d'erreur, pas le code des fonctions.
3. **MDN** : [reduce](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce),
   [toSorted](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted),
   [localeCompare](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare),
   [Math.round](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/round).
