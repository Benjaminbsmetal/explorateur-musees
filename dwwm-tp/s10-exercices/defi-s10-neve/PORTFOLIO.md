# Névé, la page de lancement d'une tente

Défi d'intégration de la formation DWWM, maquette fournie.

<!-- Complétez ce modèle, puis publiez-le avec la page : il peut devenir le README.md de votre dépôt public.
     Aucune donnée personnelle : ni adresse e-mail, ni numéro de téléphone, ni adresse postale.
     Les crédits, en bas, restent dans la version publiée. -->

## Le projet

La page de lancement de Névé, une tente de montagne inventée pour la formation : une carte, puis une page
complète, sur un fond sombre, avec une grille en mosaïque et un choix de week-end d'essai. La maquette, les
textes, les photos et le guide de style étaient fournis ; le HTML, le CSS et le JavaScript sont de moi.

## Ce que j'ai réalisé

Cochez ce que vous avez fait (remplacez `[ ]` par `[x]`), supprimez le reste.

- [ ] Intégration : la carte « La nuit » et la page, fidèles à la maquette
- [ ] Adaptation au téléphone : mobile first, de 375 px à 1280 px
- [ ] JavaScript : le choix du samedi affiche les refuges ouverts, triés par date de fin (logique testée)
- [ ] JavaScript : les essais chargés avec `fetch`, avec les messages de chargement et d'erreur
- [ ] Accessibilité : focus visible au clavier, textes alternatifs, validateur du W3C, WAVE, Lighthouse 90 ou plus

## Les techniques employées

Gardez celles que vous avez employées, supprimez les autres.

- HTML sémantique : `header`, `nav`, `main`, `section`, `article`, `footer`
- CSS Grid : une mosaïque de six cases (`grid-column` et `grid-row` en `span`), Flexbox pour l'en-tête
- `object-fit: cover`, `aspect-ratio`, une image de fond sous un dégradé
- Transitions au survol et au focus, retirées avec `prefers-reduced-motion`
- Deux polices hébergées en WOFF2 (Instrument Sans, Geist Mono)
- JavaScript en modules : `filter`, `toSorted`, `createElement`, `textContent`, l'événement `change`
- `fetch`, `async` / `await`, `try` / `catch`
- Tests automatiques avec Vitest

## Le site en ligne

Le site en ligne : <!-- collez ici l'adresse https://pseudo.github.io/nom-du-depot/ -->

## Crédits

La marque Névé, la tente, les refuges et les essais sont inventés pour la formation.

Photos (Licence Unsplash, https://unsplash.com/license) :

- [Niklas](https://unsplash.com/photos/v1r9oTqvMbo) : la tente éclairée au fond d'une vallée, la nuit
- [Sarmat Batagov](https://unsplash.com/photos/lhr31vfIAF8) : la tente sous les filés d'étoiles
- [Konrad Nowacki](https://unsplash.com/photos/ek6Qjkto3TU) : la toile et son hauban orange
- [Joshua Woroniecki](https://unsplash.com/photos/u2Q_gr1Jfn4) : le sac à dos entre des rochers
- [Florian Schindler](https://unsplash.com/photos/aRMan3DN1xM) : l'arête rocheuse aux sommets dorés
- [Kimia Alavi](https://unsplash.com/photos/Ujxwl6kO7RM) : la tente au-dessus d'une mer de nuages

Polices (SIL Open Font License 1.1, fichiers de licence dans `fonts/`) :

- Instrument Sans, The Instrument Sans Project Authors : https://github.com/google/fonts/tree/main/ofl/instrumentsans
- Geist Mono, The Geist Project Authors : https://github.com/google/fonts/tree/main/ofl/geistmono
