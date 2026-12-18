# Une fonction qui renvoie une valeur : return

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : écrire une fonction qui reçoit des valeurs (les paramètres)
et qui **renvoie** un résultat avec `return`.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/js-fonction-return-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : `fail 4`. C'est normal : rien n'est encore écrit.

## Le rappel : return

Une fonction reçoit des valeurs entre les parenthèses (les **paramètres**),
fait un calcul, puis **renvoie** le résultat avec `return`.
Le code qui appelle la fonction récupère ce résultat.

```js
// Une fonction qui reçoit un prix et renvoie le double
function double(price) {
  // return renvoie le résultat ; la fonction s'arrête ici
  return price * 2;
}
// L'appel : result reçoit la valeur renvoyée, 10
const result = double(5);
```

**L'erreur fréquente** : écrire `console.log(price * 2)` à la place de
`return price * 2`. Le nombre s'affiche dans le terminal, mais la fonction
renvoie `undefined` : le test échoue avec `undefined` dans le message
(`actual: undefined`). La correction : `return`, pas `console.log`.

## Partie 1 — Trois fonctions, de moins en moins d'aide (20 min)

Toutes les fonctions de la partie 1 s'écrivent dans `partie-1.js`.

### Étape 1 — Le code complet, à taper puis à expliquer

Un musée vend ses billets 8 euros pour un adulte et 3 euros pour un enfant.
Dans `partie-1.js`, remplacez la fonction `totalPrice` par ce code ;
tapez aussi les commentaires.

```js
// Le prix total : 8 euros par adulte, 3 euros par enfant
export function totalPrice(adults, children) {
  // Le prix des adultes
  const adultsPrice = adults * 8;
  // Le prix des enfants
  const childrenPrice = children * 3;
  // return renvoie le total à qui a appelé la fonction
  return adultsPrice + childrenPrice;
}
```

Puis répondez à voix haute ou sur une feuille :

1. Que valent `adults` et `children` quand on appelle `totalPrice(2, 3)` ?
2. Que fait la ligne `return` ?
3. Que renverrait la fonction sans la ligne `return` ?

<details>
<summary>Réponses</summary>

1. `adults` vaut `2` et `children` vaut `3` : les valeurs de l'appel, dans l'ordre.
2. Elle renvoie `16 + 9`, donc `25`, au code qui a appelé la fonction.
3. `undefined` : une fonction sans `return` ne renvoie rien.

</details>

### Étape 2 — Le même modèle, à trous

Un groupe paie 6 euros par personne. La fonction `groupPrice(people)` est
commencée dans `partie-1.js` : écrivez les deux lignes marquées `A ECRIRE`,
sur le modèle de l'étape 1 (gardez les commentaires).

### Étape 3 — La consigne seule

Écrivez la fonction `ticketLabel(name, price)` : elle renvoie le texte du
billet, par exemple `ticketLabel('Musée de la Boussole', 8)` renvoie
`'Musée de la Boussole : 8 euros'`.

<details>
<summary>Indice</summary>

Un gabarit de chaîne assemble du texte et des valeurs :
`` `${name} : ...` ``, avec des accents graves (`` ` ``,
AltGr + 7 sur un clavier AZERTY, puis Espace).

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
git add s10-exercices/soutien/js-fonction-return-1
git commit -m "Soutien : fonctions et return, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Dans `partie-2.js`, écrivez les deux fonctions, sans modèle :

1. `isFree(age)` renvoie `true` si `age` est inférieur à 18, sinon `false`.
   Par exemple, `isFree(12)` renvoie `true` ; `isFree(18)` renvoie `false`.
2. `averageVisitors(total, days)` renvoie le nombre moyen de visiteurs par jour,
   arrondi à l'entier inférieur (`Math.floor`). Si `days` vaut `0`, elle renvoie `0`
   (on ne divise pas par zéro). Par exemple, `averageVisitors(100, 3)` renvoie `33`.

<details>
<summary>Indice</summary>

Une fonction peut avoir deux `return` : le premier dans un `if`,
pour le cas particulier (`days === 0`) ; le second après, pour le cas général.
Le premier `return` atteint arrête la fonction.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : fonctions et return, partie 2"`.

## Aides

1. **Le cours** : semaine 3, [les fonctions](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s03-fondamentaux-js-2/lundi.html)
   (« Apport 1 — Les fonctions ») ; semaine 7,
   [le rappel sur les fonctions](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/lundi-apres-midi.html#rappel-fonctions).
   La fiche « Lire un message d'erreur » du cours, section Node.
2. **L'IA** : CS50.ai. Demandez ce que renvoie une fonction, ou ce que veut dire
   un message de test, pas le code de la fonction.
3. **MDN** : [return](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/return),
   [les fonctions](https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/Functions).
