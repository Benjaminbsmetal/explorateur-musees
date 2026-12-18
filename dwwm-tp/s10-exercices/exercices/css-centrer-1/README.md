# Centrer une carte au milieu de la page

**Durée** : 20 minutes.
**But** : placer la carte au centre de la fenêtre, horizontalement
et verticalement, avec Grid.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/semaine-09/soutien/` (remplacez 09 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/semaine-09/soutien/css-centrer-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `index.html` avec Live Preview, et `style.css` à côté.
5. Lancez les tests : `node --test css.test.js`

**Vous devez voir** : la carte collée en haut à gauche, et `fail 3`.

## Pourquoi c'est difficile

Une page n'a que la hauteur de son contenu : `<body>` s'arrête juste sous la carte.
On ne peut donc pas la centrer en hauteur tant que `body` n'occupe pas
toute la hauteur de la fenêtre.

## L'exemple : centrer une icône dans un carré

```css
/* Le carré devient une grille d'une seule case */
.icone {
  /* display: grid : le parent range ses enfants en grille */
  display: grid;
  /* place-items: center : l'enfant au milieu de sa case */
  place-items: center;
  /* Une hauteur : sans elle, rien à centrer en hauteur */
  height: 6rem;
}
```

`place-items: center` centre l'enfant **dans** le parent, dans les deux sens
(c'est la même chose que `align-items: center` et `justify-items: center`).

## À vous, sur `body`

1. Dans la règle `body` de `style.css` : `display: grid;` et `place-items: center;`.
   **Vous devez voir** : la carte centrée en largeur, toujours collée en haut.
2. Toujours sur `body` : `min-height: 100vh;` (au moins la hauteur de la fenêtre :
   `vh` = 1 % de la hauteur de la fenêtre, vu en semaine 8).
   **Vous devez voir** : la carte au milieu de la fenêtre.
3. Toujours sur `body` : `margin: 0;`. **Vous devez voir** : plus de barre de défilement.

**Réussi si** : `node --test css.test.js` affiche `fail 0`, et la carte reste
au centre quand vous changez la taille de l'aperçu (375 px, puis grand écran).

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 09 par le numéro de la semaine en cours) :

```bash
git status
git add semaine-09/soutien/css-centrer-1
git commit -m "Centre la carte avec Grid"
git push
```

## Aides

1. **Le cours** : semaine 6, [Grid](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s06-html-css-suite/mardi.html#apport-grid).
2. **L'IA** : CS50.ai. Demandez pourquoi `body` ne prend pas toute la hauteur,
   pas la règle à écrire.
3. **MDN** : [place-items](https://developer.mozilla.org/fr/docs/Web/CSS/Reference/Properties/place-items),
   [Grid](https://developer.mozilla.org/fr/docs/Learn_web_development/Core/CSS_layout/Grids).
