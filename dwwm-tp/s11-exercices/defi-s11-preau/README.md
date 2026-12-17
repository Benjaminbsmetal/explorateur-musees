# Défi de la semaine 11 : la Ligue du Préau

Un défi d'intégration : vous recevez le contenu, les photos, les polices et un guide de style ;
vous reproduisez la maquette en HTML et en CSS, puis vous la rendez vivante en JavaScript.
La maquette (les captures à 375 px et à 1280 px, au survol et au focus du clavier) est sur la page du cours :
semaine 11, vendredi 18/12 après-midi, section « Défi de la semaine ».

La Ligue du Préau est une ligue de basket en 3 contre 3, inventée pour le cours, comme ses six équipes et son
terrain. La page est son tableau de bord du vendredi soir : les matchs du soir et le classement.

## Le dossier

- `contenu.md` : tous les textes de la page, déjà écrits. Copiez-les.
- `guide-de-style.md` : les couleurs, les polices, les tailles, les espaces et les formes.
- `images/` : les deux photos (Unsplash, crédits dans `CREDITS.md`) ; `fonts/` : les deux polices (Barlow et
  Barlow Condensed) et leur licence (`OFL.txt`).
- `CREDITS.md` : d'où viennent les photos et les polices.
- `carte.html` et `style.css` : les fichiers de départ du palier 1.
- `tableau.html` et `tableau.css` : le tableau du classement et son style, **fournis tout écrits** (palier 2) :
  lisez leurs commentaires, puis copiez-les comme l'indique la page du cours.
- `logic.js` : la logique des paliers 2 et 3, à écrire ; `classement.js` (palier 2), `matchs.js` et
  `maintenant.js` (palier 3) : fournis, ne les modifiez pas.
- `PORTFOLIO.md` : le modèle de présentation, si vous publiez le défi sur GitHub Pages (facultatif).

## Les user stories

1. En tant que supporter, je veux voir sur une carte l'état d'un match et le score des deux équipes. (Palier 1)
2. En tant que supporter, je veux les matchs du soir et le classement sur une seule page, lisible sur mon
   téléphone comme sur un ordinateur. (Palier 2)
3. En tant que supporter qui utilise un lecteur d'écran, je veux que chaque case du classement soit annoncée
   avec son club et sa colonne. (Palier 2 : le tableau fourni le fait déjà, lisez comment.)
4. En tant que supporter d'un club, je veux le choisir dans une liste, le retrouver d'un coup d'œil dans le
   classement et lire sa place et son retard sur la tête. (Palier 2)
5. En tant que supporter, je veux savoir tout de suite quel match est en direct, et quelles équipes jouent. (Palier 3)
6. En tant que supporter qui utilise le clavier, je veux voir où je suis quand j'appuie sur Tab. (Paliers 1 à 3)

## Les trois paliers

- **Palier 1 : la carte d'un match** (guidé, 45 min). Fichiers `carte.html` et `style.css`, étapes sur la page du cours.
- **Palier 2 : le tableau de bord** (semi-guidé, 1 h 15). Vous créez `index.html` et vous complétez `style.css`.
  Puis **suivre une équipe** (semi-guidé, 40 min) : la liste, la logique dans `logic.js` et ses tests, puis
  `app.js`, que vous créez. Tests : depuis `s11-exercices`, `npx vitest run defi-s11-preau.test.js`.
- **Palier 3 : en direct ?** (autonome, 1 h). La suite de `logic.js` et ses tests, puis la suite d'`app.js`.
  Tests : depuis `s11-exercices`, `npx vitest run defi-s11-preau.defi.test.js`.

## Rendu conseillé

Ce défi des vacances est conseillé, jamais obligatoire : le travail à la maison ne l'est jamais, pendant les
vacances non plus. Si vous le faites, poussez votre travail dans `dwwm-tp` (`git push`), dossier
`s11-exercices/defi-s11-preau/`, avant le lundi 04/01 à 9 h : le formateur le voit dans votre dépôt. On corrige
ensemble (30 minutes, à 15 h 30) : le mardi 05/01 pour le groupe A, le mardi 12/01 pour le groupe B.

## La liste de contrôle

Pour chaque palier, avant de dire « fini » :

1. **Vous devez voir** : votre page ressemble à la maquette, à 375 px et à 1280 px
   (outils du navigateur, mode appareil), au survol et au focus du clavier.
2. **Le validateur du W3C** : collez votre HTML dans l'onglet *Validate by Direct Input* : aucune erreur.
3. **WAVE** (extension du navigateur) : aucune erreur, aucune erreur de contraste.
4. **Lighthouse**, catégorie *Accessibilité* : 90 ou plus.
5. **Au clavier** : avec Tab, chaque lien et la liste ont un contour bien visible.
