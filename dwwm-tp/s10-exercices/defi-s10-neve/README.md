# Défi de la semaine 10 : Névé, la page de lancement d'une tente

Un défi d'intégration : vous recevez le contenu, les photos, les polices et un guide de style ;
vous reproduisez la maquette en HTML et en CSS, puis vous la rendez interactive en JavaScript.
La maquette (les captures à 375 px et à 1280 px, au survol et au focus du clavier) est sur la page du cours :
semaine 10, vendredi 11/12 après-midi, section « Défi de la semaine ».

La marque Névé, la tente, les refuges et les essais sont inventés pour le cours.

## Le dossier

- `contenu.md` : tous les textes de la page, déjà écrits. Copiez-les.
- `guide-de-style.md` : les couleurs, les polices, les tailles, les espaces et les formes.
- `images/` : les photos (Unsplash, crédits dans `CREDITS.md`) ; `fonts/` : les deux polices (Instrument Sans, Geist Mono) et leurs licences.
- `CREDITS.md` : d'où viennent les photos et les polices.
- `carte.html` et `style.css` : les fichiers de départ du palier 1.
- `essais.js`, `essais.css` et `logic.js` : les fichiers de départ du palier 2 (les essais dans un module, le style
  du panneau des essais, déjà écrit, et la logique à écrire) ; `essais.json` : les mêmes essais, chargés au palier 3.
- `PORTFOLIO.md` : le modèle de présentation à compléter si vous publiez le défi sur GitHub Pages.

## Les user stories

1. En tant que randonneur, je veux voir une qualité de la tente sur une carte claire : la photo, le titre, une phrase. (Palier 1)
2. En tant que randonneur, je veux découvrir la tente sur une seule page, lisible sur mon téléphone
   comme sur un ordinateur : ses chiffres et ses qualités. (Palier 2)
3. En tant que randonneur, je veux choisir un samedi et voir les refuges qui me prêtent une tente ce jour-là,
   de l'essai qui finit le plus tôt à celui qui finit le plus tard. (Palier 2)
4. En tant que randonneur, je veux que la liste des essais soit toujours à jour et être prévenu si elle ne se
   charge pas, puis précommander la tente. (Palier 3)
5. En tant que randonneur qui utilise le clavier, je veux voir où je suis quand j'appuie sur Tab. (Paliers 1 à 3)

## Les trois paliers

- **Palier 1 : la carte « La nuit »** (guidé, 45 min). Fichiers `carte.html` et `style.css`, étapes sur la page du cours.
- **Palier 2 : la page de lancement et le choix du samedi** (semi-guidé, 1 h 10) : l'en-tête, le haut de la page,
  la mosaïque, le panneau des essais, le pied de page ; vous créez `index.html` et vous complétez `style.css` ;
  puis les week-ends d'essai : la logique dans `logic.js` (testée), l'affichage dans `app.js`, que vous créez.
  Tests : depuis `s10-exercices`, `npx vitest run defi-s10-neve.test.js`.
- **Palier 3 : le chargement et la précommande** (autonome, 1 h) : les essais chargés avec `fetch` depuis
  `essais.json`, avec le chargement et l'erreur ; la vignette en `aspect-ratio` ; le bandeau photo de la précommande
  et la photo qui grossit au survol. Tests : `npx vitest run defi-s10-neve.defi.test.js`.
  Ouvrez la page avec Live Preview : `fetch` ne lit pas un fichier ouvert directement depuis le disque.
- **Pour finir, si vous le voulez** : publiez le défi sur GitHub Pages, dans un dépôt public à part (jamais
  `dwwm-tp`), avec `PORTFOLIO.md` complété (étapes sur la page du cours).

## À rendre

Le lundi 14/12 à 16 h au plus tard : le lien de votre commit dans `dwwm-tp` (page du commit sur GitHub), envoyé au formateur.
Rendez ce que vous avez fait vendredi : le travail à la maison n'est pas obligatoire.
On corrige ensemble le mercredi 16/12, l'après-midi.

## La liste de contrôle

Pour chaque palier, avant de dire « fini » :

1. **Vous devez voir** : votre page ressemble à la maquette, à 375 px et à 1280 px
   (outils du navigateur, mode appareil), au survol et au focus du clavier.
2. **Le validateur du W3C** : collez votre HTML dans l'onglet *Validate by Direct Input* : aucune erreur.
3. **WAVE** (extension du navigateur) : aucune erreur, aucune erreur de contraste.
4. **Lighthouse**, catégorie *Accessibilité* : 90 ou plus.
5. **Au clavier** : avec Tab, chaque lien, chaque bouton et la liste des samedis ont un contour orange bien visible.
