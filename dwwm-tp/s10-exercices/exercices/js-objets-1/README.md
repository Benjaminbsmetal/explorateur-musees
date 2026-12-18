# Les objets : créer, lire, renvoyer

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : créer un objet, lire ses propriétés avec un point,
et écrire des fonctions qui reçoivent ou renvoient un objet.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/js-objets-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : `fail 3`. C'est normal : rien n'est encore écrit.

## Le rappel : un objet

Un objet regroupe plusieurs informations sur **une** chose, chacune sous
un nom : une **propriété**. On lit une propriété avec un point.

```js
// Un musée : trois propriétés, chacune avec sa valeur
const museum = { name: 'Musée de la Boussole', city: 'Kerbriac', price: 8 };
// On lit une propriété avec un point : 'Kerbriac'
console.log(museum.city);
```

**L'erreur fréquente** : lire une propriété qui n'existe pas, par exemple
`museum.ville` au lieu de `museum.city`. JavaScript ne signale aucune erreur :
il renvoie `undefined`, et le texte affiche « undefined ». Vérifiez le nom
exact de la propriété dans l'objet.

## Partie 1 — Trois fonctions, de moins en moins d'aide (20 min)

Toutes les fonctions s'écrivent dans `logic.js`.

### Étape 1 — Le code complet, à taper puis à expliquer

`createMuseum(name, city)` renvoie un nouveau musée, sans visiteur.
Dans `logic.js`, remplacez la fonction `createMuseum` par ce code ;
tapez aussi les commentaires.

```js
// Un nouveau musée, sans visiteur
export function createMuseum(name, city) {
  // On renvoie un objet : une propriété par information
  return {
    // La propriété name reçoit le paramètre name
    name: name,
    city: city,
    // Un nouveau musée n'a encore aucun visiteur
    visitors: 0,
  };
}
```

Puis répondez à voix haute ou sur une feuille :

1. Dans `name: name`, que désigne le premier `name`, et le second ?
2. Que renvoie `createMuseum('Grange aux Horloges', 'Saint-Ondrel')` ?
3. Comment lire ensuite le nombre de visiteurs de ce musée ?

<details>
<summary>Réponses</summary>

1. Le premier est le nom de la propriété ; le second, la valeur du paramètre.
2. `{ name: 'Grange aux Horloges', city: 'Saint-Ondrel', visitors: 0 }`.
3. Avec un point : `museum.visitors` (si l'objet est rangé dans `museum`).

</details>

### Étape 2 — Le même modèle, à trous

`museumLabel(museum)` renvoie le nom et la ville, séparés par un tiret :
`'Atelier des Vitraux - Kerbriac'`. Dans `logic.js`, écrivez la ligne marquée
`A ECRIRE` : complétez les deux `${...}`.

### Étape 3 — La consigne seule

Chaque musée est fermé un jour de la semaine : sa propriété `closedDay`
(par exemple `'lundi'`). Écrivez `isOpenOn(museum, day)` : elle renvoie
`true` si le musée est ouvert le jour `day`, sinon `false`.

<details>
<summary>Indice</summary>

Le musée est ouvert quand `day` est **différent** de son jour de fermeture.
L'opérateur « différent de » s'écrit `!==`.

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
git add s10-exercices/soutien/js-objets-1
git commit -m "Soutien : les objets, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Dans `logic.js`, écrivez les deux dernières fonctions. Le musée reçu a cinq
propriétés : `name`, `city`, `closedDay`, `price` et `visitors`.

1. `ticketFor(museum, age)` renvoie un **objet** billet : `{ museum, price }`,
   avec le nom du musée ; le prix vaut `0` avant 18 ans, sinon le prix du musée.
   Par exemple, pour un adulte au Moulin des Couleurs (7 euros) :
   `{ museum: 'Moulin des Couleurs', price: 7 }`.
2. `withVisitors(museum, count)` renvoie un **nouvel** objet musée, identique,
   avec `count` visiteurs de plus. Le musée reçu ne doit pas changer.

<details>
<summary>Indice — withVisitors</summary>

Écrivez un nouvel objet avec ses cinq propriétés : les quatre premières
recopiées du musée reçu (`name: museum.name`…), la cinquième calculée.
N'écrivez pas `museum.visitors = …` : cela modifierait le musée reçu.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : les objets, partie 2"`.

## Aides

1. **Le cours** : semaine 7, [les objets](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s07-js-avance/mardi-apres-midi.html#apport-objets).
   La fiche « Lire un message d'erreur » du cours, section Node.
2. **L'IA** : CS50.ai. Demandez comment lire ou créer une propriété,
   pas le code des fonctions.
3. **MDN** : [les bases des objets](https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/Object_basics).
