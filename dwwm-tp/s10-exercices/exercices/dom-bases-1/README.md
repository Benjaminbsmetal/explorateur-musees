# Le DOM pas à pas : une fiche de musée qui réagit

**Durée** : 30 minutes.
**But** : refaire, étape par étape, les quatre gestes du DOM sur une même page.
Les étapes 1 à 4 donnent le code : tapez-le, **avec ses commentaires**,
une ligne après l'autre, sans copier-coller. L'étape 5 est à écrire
sans le code, avec les mêmes gestes.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/semaine-09/soutien/` (remplacez 09 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/semaine-09/soutien/dom-bases-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `index.html` avec Live Preview, puis la console (F12).
5. Lancez les tests : `node --test dom.test.js`

**Vous devez voir** : `fail 5`. C'est normal : rien n'est encore écrit.

Tout s'écrit dans `app.js`, sous l'objet `museum`, déjà écrit.
Après chaque étape : enregistrez, regardez la page, relancez les tests.

## Étape 1 — Trouver les éléments

```js
// Le nom du musée, dans la carte
const nameElement = document.querySelector('#nom');
// La ville du musée
const cityElement = document.querySelector('#ville');
// Le bouton Visité
const visitedButton = document.querySelector('#visite');
// La carte entière
const card = document.querySelector('#carte');
```

**Vous devez voir** : rien ne change dans la page ; la console n'affiche
aucune erreur rouge.

## Étape 2 — Écrire le texte

L'objet `museum` (en haut d'`app.js`) contient le nom et la ville.

```js
// Le nom vient de l'objet museum
nameElement.textContent = museum.name;
// La ville aussi
cityElement.textContent = museum.city;
```

**Vous devez voir** : « Musée des phares et balises », puis « Ouessant ».

## Étape 3 — Réagir au clic : la carte change

```js
// Au clic sur le bouton Visité
visitedButton.addEventListener('click', () => {
  // La carte prend la classe des musées visités
  card.classList.add('carte--visitee');
  // Le texte du bouton change
  visitedButton.textContent = 'Déjà visité';
});
```

**Vous devez voir** : au clic, la carte devient verte et le bouton
affiche « Déjà visité ».

## Étape 4 — Compter les clics

```js
// Le bouton J'aime et le compteur
const likeButton = document.querySelector('#aime');
// Le paragraphe qui affiche le nombre
const counter = document.querySelector('#compteur');
// let : ce nombre va changer
let likes = 0;
// Au clic sur J'aime
likeButton.addEventListener('click', () => {
  // Un clic de plus
  likes = likes + 1;
  // Le nouveau nombre, dans la page
  counter.textContent = `${likes} j'aime`;
});
```

**Vous devez voir** : à chaque clic, « 1 j'aime », « 2 j'aime », « 3 j'aime »…

## Étape 5 — À vous, sans le code

Dans l'écouteur du bouton J'aime, sous la ligne qui écrit le nombre :
à partir de 3 clics, ajoutez la classe `compteur--actif` au compteur.
Vous connaissez `if` (semaine 2) et `classList.add` (étape 3).

**Vous devez voir** : aux deux premiers clics, le compteur reste noir ;
au troisième, il passe en vert et en gras.

**Réussi si** : `node --test dom.test.js` affiche `fail 0`, et la page
réagit comme décrit à chaque étape, sans erreur rouge dans la console.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 09 par le numéro de la semaine en cours) :

```bash
git status
git add semaine-09/soutien/dom-bases-1
git commit -m "Ajoute la fiche de musée qui réagit"
git push
```

## Aides

1. **Le cours** : semaine 8, [le DOM : lire et modifier la page](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/lundi-matin.html#apport-dom) ;
   [les événements](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/lundi-apres-midi.html#apport-evenements).
2. **L'IA** : CS50.ai. Collez un message de la console et demandez
   ce qu'il veut dire, pas le code de l'étape 5.
3. **MDN** : [querySelector](https://developer.mozilla.org/fr/docs/Web/API/Document/querySelector),
   [textContent](https://developer.mozilla.org/fr/docs/Web/API/Node/textContent),
   [classList](https://developer.mozilla.org/fr/docs/Web/API/Element/classList),
   [addEventListener](https://developer.mozilla.org/fr/docs/Web/API/EventTarget/addEventListener).
