# La Ligue du Préau, le tableau de bord d'une ligue de basket 3x3

Défi d'intégration de la formation DWWM, maquette fournie.

La Ligue du Préau, ses six équipes et son terrain sont inventés pour la formation. La maquette, les textes, le
guide de style, les photos et les polices étaient fournis ; le code HTML, CSS et JavaScript est le mien.

<!-- Complétez ce modèle, puis publiez-le avec la page (il peut devenir le README.md du dépôt public).
     Aucune donnée personnelle : prénom ou pseudonyme, ni adresse e-mail, ni téléphone. -->

## Ce que j'ai réalisé

Cochez ce que vous avez fait (remplacez `[ ]` par `[x]`), supprimez le reste.

- [ ] L'intégration de la maquette en HTML et en CSS : la carte d'un match, puis la page entière.
- [ ] L'adaptation au téléphone (mobile first), vérifiée à 375 px et à 1280 px.
- [ ] Le JavaScript : suivre une équipe dans le classement (logique testée avec Vitest).
- [ ] Le JavaScript : l'état des matchs en direct, calculé selon le jour et l'heure (logique testée avec Vitest).
- [ ] L'accessibilité : tableau avec légende et en-têtes (`caption`, `th scope`), focus visible au clavier,
      phrase annoncée par les lecteurs d'écran (`aria-live`), contrastes vérifiés avec WAVE et Lighthouse.

## Les techniques employées

Gardez celles que vous avez utilisées, supprimez les autres.

- HTML sémantique : `header`, `main`, `section`, `article`, `aside`, `footer`, un tableau accessible.
- CSS : Flexbox, mobile first (`@media`), en-tête collant (`position: sticky`), `object-fit`, polices
  hébergées (`@font-face`), variables CSS.
- États au survol et au focus, transitions de couleur, `prefers-reduced-motion`.
- JavaScript : modules, DOM, événement `change`, fonctions pures dans `logic.js`, tests avec Vitest.
- Zébrage du tableau avec `:nth-child`, dates avec `getDay`, `getHours` et `getMinutes`.

## Le site en ligne

Le site en ligne : <!-- collez ici l'adresse de GitHub Pages, par exemple https://pseudo.github.io/defi-preau/ -->

## Crédits

Ces crédits restent dans la version publiée.

- Photos (Licence Unsplash) : [les lignes d'un terrain en plein air](https://unsplash.com/photos/a-blue-basketball-court-with-white-lines-on-it-IIGByb29Hq8),
  par [Ivan Rohovchenko](https://unsplash.com/@ivrn) ;
  [un panier et son filet, la nuit](https://unsplash.com/photos/a-basketball-going-through-the-hoop-of-a-basketball-hoop-PkM20TAbr0k),
  par [Benoit Roy](https://unsplash.com/@beroy).
- Polices : Barlow et Barlow Condensed, The Barlow Project Authors, licence SIL Open Font License 1.1
  (`fonts/OFL.txt`).
