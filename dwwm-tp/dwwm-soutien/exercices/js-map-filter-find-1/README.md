# De la boucle à la méthode : map, filter et find

**Durée** : 20 minutes.
**But** : écrire avec `map`, `filter` et `find` trois fonctions que vous savez
déjà écrire avec une boucle `for...of`.

Fiche à garder ouverte : `fiches/rappel-map-filter-find.md` (dans `dwwm-soutien`).

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s11-exercices/soutien/` (remplacez 11 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-map-filter-find-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `data.js` : les six oeuvres d'un musée inventé. Ne modifiez pas ce fichier.
5. Lancez les tests : `npx vitest run logic.test.js`

**Vous devez voir** : `Tests  4 failed (4)`. C'est normal : rien n'est encore écrit.
Si `npx` vous demande d'installer des paquets (`Need to install the following packages`),
répondez `n`, puis lancez `npm install` depuis `~/dwwm/dwwm-tp/s11-exercices`, et recommencez.

## L'idée

Dans `logic.js`, chaque fonction existe deux fois : la version **boucle**,
déjà écrite, et la version **méthode**, à écrire juste en dessous.
La méthode fait la boucle à votre place : vous ne donnez que ce qu'il faut
faire pour **une** oeuvre.

## Étape 1 — map, le code complet à taper puis à expliquer

Remplacez la fonction `titles` par celle-ci, commentaire compris :

```js
export function titles(works) {
  // map : pour chaque oeuvre, on range son titre
  return works.map((work) => work.title);
}
```

Puis répondez à voix haute ou sur une feuille :

1. Combien de fois la fonction fléchée est-elle appelée avec `data.js` ?
2. Dans `titlesLoop`, quelle ligne fait le même travail que `work.title` ?

<details>
<summary>Réponses</summary>

1. Six fois : une par oeuvre.
2. `result.push(work.title);` : `map` crée le tableau et fait le `push` à votre place.

</details>

## Étape 2 — filter, la ligne à trous

Dans `worksInRoom`, complétez la ligne `// A ECRIRE` (enlevez les `//` du
début). Regardez la condition du `if` de `worksInRoomLoop` : c'est la même.

## Étape 3 — find, la consigne seule

Écrivez `findById(works, id)` : elle renvoie l'oeuvre (l'objet entier) qui a
cet identifiant, ou `undefined` si aucune ne l'a.

<details>
<summary>Indice</summary>

Même forme que `filter` à l'étape 2. `find` renvoie déjà `undefined` quand rien
ne correspond : aucun `if` n'est nécessaire.

</details>

## Vérifier

**Réussi si** : `npx vitest run logic.test.js` affiche `Tests  4 passed (4)`,
et vous savez répondre aux deux questions de l'étape 1.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 11 par le numéro de la semaine en cours) :

```bash
git status
git add s11-exercices/soutien/js-map-filter-find-1
git commit -m "Soutien : de la boucle a map, filter et find"
git push
```

## Aides

1. **Le cours** : semaine 7,
   [callback et map](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/lundi-apres-midi.html#apport-map),
   [filter et find](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-matin.html#apport-filter).
2. **L'IA** : CS50.ai. Demandez ce que renvoie `find` quand rien ne correspond,
   pas le code des fonctions.
3. **MDN** : [map](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/map),
   [filter](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/filter),
   [find](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/find).
