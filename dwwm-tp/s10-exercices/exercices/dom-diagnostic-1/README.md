# Diagnostic : le DOM, les bases

**Durée** : 20 minutes.
**But** : savoir quelle étape du DOM vous devez retravailler.
Quatre questions, une par geste déjà vu en cours : sélectionner un élément,
modifier son texte, lui ajouter une classe, réagir à un clic.

Chaque question suit le même ordre : pourquoi, un exemple expliqué
ligne par ligne, puis à vous, sur un autre élément de la page.
Ce n'est pas une évaluation : un test qui reste rouge est
une information utile, pas une faute.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/semaine-09/soutien/` (remplacez 09 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/semaine-09/soutien/dom-diagnostic-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `index.html` avec Live Preview (clic droit sur le fichier,
   *Show Preview*), puis la console (*Ouvrir dans le navigateur*, F12, onglet **Console**).
5. Lancez les tests : `node --test dom.test.js`

**Vous devez voir** : `fail 4`. C'est normal : rien n'est encore écrit.

Vous écrivez tout dans `app.js`, l'une sous l'autre, dans l'ordre des questions.
Après chaque question : enregistrez, regardez la page, relancez les tests,
puis notez dans `bilan.md` si c'est réussi.
Après 5 minutes bloqué sur la même question : notez où vous vous
êtes arrêté dans `bilan.md`, puis passez à la suivante.

## Question 1 — Sélectionner un élément

**Pourquoi** : pour agir sur un élément de la page, JavaScript doit d'abord
le trouver, et le ranger dans une constante.

**Exemple** (le paragraphe d'id `message`) :

```js
// querySelector : le premier élément qui a l'id message
const message = document.querySelector('#message');
// Dans la console : l'élément trouvé
console.log(message);
```

**À vous** : sélectionnez la carte (id `carte`) dans une constante `card`,
puis le bouton (id `bouton`) dans une constante `button`. Affichez-les
dans la console.

**Vous devez voir** : dans la console, `<article id="carte" …>`, puis `<button id="bouton" …>`.
Si la console affiche `null` : l'id est mal écrit, ou le `#` manque.

## Question 2 — Modifier le texte

**Pourquoi** : la page change sans être rechargée : on remplace le texte
d'un élément déjà sélectionné.

**Exemple** :

```js
// textContent : le texte de l'élément, remplacé
message.textContent = 'Bienvenue';
```

**À vous** : sélectionnez le titre (id `titre`) dans une constante `title`,
puis remplacez son texte par `Musée des phares`.

**Vous devez voir** : le titre de la page devient « Musée des phares ».

## Question 3 — Ajouter une classe

**Pourquoi** : le style est déjà écrit dans `style.css` ; JavaScript
ajoute la classe, et le style s'applique.

**Exemple** :

```js
// classList.add : on ajoute une classe à l'élément
message.classList.add('message');
```

**À vous** : ajoutez la classe `carte--favori` à la carte (`card`).

**Vous devez voir** : la carte prend un fond vert pâle et un bord vert.

## Question 4 — Réagir à un clic

**Pourquoi** : le code d'un écouteur ne s'exécute pas tout de suite :
il attend le clic.

**Exemple** (un clic sur le titre) :

```js
// addEventListener : la fonction attend le clic sur le titre
title.addEventListener('click', () => {
  // Elle ne s'exécute qu'au clic
  message.textContent = 'Vous avez cliqué sur le titre';
});
```

**À vous** : au clic sur le bouton (`button`), écrivez `Ajouté aux favoris`
dans le paragraphe `message`.

**Vous devez voir** : rien au chargement ; après un clic sur le bouton,
« Ajouté aux favoris » sous la carte.

**Réussi si** : `bilan.md` est rempli pour les quatre questions.
Les tests au vert sont un plus, pas une condition.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 09 par le numéro de la semaine en cours) :

```bash
git status
git add semaine-09/soutien/dom-diagnostic-1
git commit -m "Ajoute le diagnostic DOM"
git push
```

## Aides

1. **Le cours** : semaine 8, [le DOM : lire et modifier la page](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/lundi-matin.html#apport-dom) ;
   [les événements](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/lundi-apres-midi.html#apport-evenements).
2. **L'IA** : CS50.ai. Demandez ce que veut dire un message de la console,
   ou pourquoi `querySelector` renvoie `null`, pas la ligne à écrire.
3. **MDN** : [querySelector](https://developer.mozilla.org/fr/docs/Web/API/Document/querySelector),
   [textContent](https://developer.mozilla.org/fr/docs/Web/API/Node/textContent),
   [classList](https://developer.mozilla.org/fr/docs/Web/API/Element/classList),
   [addEventListener](https://developer.mozilla.org/fr/docs/Web/API/EventTarget/addEventListener).
