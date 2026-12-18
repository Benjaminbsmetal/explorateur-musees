# La même fonction, trois écritures : function et fonction fléchée

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : écrire la même fonction de trois façons, et savoir quand `return`
est obligatoire.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/js-fonction-flechee-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : `fail 3`. C'est normal : rien n'est encore écrit.

## Le rappel : trois écritures, le même résultat

| Écriture | Forme | `return` |
|---|---|---|
| 1. Déclaration de fonction | `function nom(x) { return …; }` | obligatoire |
| 2. Fonction fléchée avec accolades | `const nom = (x) => { return …; };` | obligatoire |
| 3. Fonction fléchée courte | `const nom = (x) => …;` | **aucun** : le résultat est renvoyé tout seul |

Les trois s'appellent de la même façon : `nom(8)`.

**L'erreur fréquente** : des accolades **sans** `return`.
`(price) => { price / 2; }` calcule le résultat, puis le jette : la fonction
renvoie `undefined`. La correction : ajouter `return`, ou enlever les
accolades (écriture 3).

## Partie 1 — Trois fonctions, de moins en moins d'aide (20 min)

Toutes les fonctions de la partie 1 s'écrivent dans `partie-1.js`.

### Étape 1 — Le code complet, à taper puis à expliquer

`halfPrice` renvoie le prix divisé par 2 (le tarif enfant).
Dans `partie-1.js`, remplacez les trois lignes de l'étape 1 par ce code ;
tapez aussi les commentaires.

```js
// 1. La déclaration de fonction
export function halfPriceClassic(price) {
  // return renvoie le prix divisé par 2
  return price / 2;
}

// 2. La fonction fléchée avec accolades : return obligatoire
export const halfPriceArrow = (price) => {
  return price / 2;
};

// 3. La fonction fléchée courte : sans accolades, sans return
export const halfPriceShort = (price) => price / 2;
```

Puis répondez à voix haute ou sur une feuille :

1. Que renvoient `halfPriceClassic(8)`, `halfPriceArrow(8)` et `halfPriceShort(8)` ?
2. Dans l'écriture 2, que se passe-t-il si on enlève `return` ?
3. Pourquoi l'écriture 3 n'a-t-elle pas besoin de `return` ?

<details>
<summary>Réponses</summary>

1. `4` toutes les trois : c'est la même fonction.
2. Elle renvoie `undefined` : avec des accolades, `return` est obligatoire.
3. Sans accolades, la fonction fléchée renvoie directement ce qui suit `=>`.

</details>

### Étape 2 — Le même modèle, à trous

`welcome(name)` renvoie `'Bienvenue, Lou !'` pour `'Lou'`.
Dans `partie-1.js`, les trois écritures sont commencées : complétez les lignes
marquées `A ECRIRE` et `A REMPLACER`, sur le modèle de l'étape 1.

### Étape 3 — La consigne seule

`isAdult(age)` renvoie `true` à partir de 18 ans, sinon `false`.
Dans `partie-1.js`, écrivez-la trois fois : `isAdultClassic` (déclaration
de fonction), `isAdultArrow` (fléchée avec accolades) et `isAdultShort`
(fléchée courte).

<details>
<summary>Indice</summary>

`age >= 18` vaut déjà `true` ou `false` : on peut le renvoyer directement,
sans `if`.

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
git add s10-exercices/soutien/js-fonction-flechee-1
git commit -m "Soutien : trois ecritures d'une fonction, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Ouvrez `partie-2.js` : quatre fonctions. Les trois premières marchent ;
la quatrième, `priceWithFee`, a un bug : elle doit ajouter 2 euros au prix.

1. Lancez `node --test partie-2.test.js` et lisez les tests en rouge.
2. Réécrivez les quatre fonctions en fonctions fléchées **courtes**
   (écriture 3), en gardant `export` et leur nom.
3. Corrigez le bug de `priceWithFee` au passage.

<details>
<summary>Indice — deux paramètres</summary>

Avec deux paramètres, les parenthèses restent :
`const nom = (a, b) => a + b;`.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0` :
les fonctions marchent, et le fichier ne contient plus ni `function`
ni `return`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : trois ecritures d'une fonction, partie 2"`.

## Aides

1. **Le cours** : semaine 7, [le rappel sur les fonctions](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/lundi-apres-midi.html#rappel-fonctions)
   et [callback et map](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/lundi-apres-midi.html#apport-map)
   (la fonction fléchée).
2. **L'IA** : CS50.ai. Demandez quand `return` est obligatoire dans une
   fonction fléchée, pas le code des fonctions.
3. **MDN** : [fonctions fléchées](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Functions/Arrow_functions),
   [return](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/return).
