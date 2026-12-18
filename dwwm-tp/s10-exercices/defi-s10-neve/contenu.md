# Contenu : Névé, la page de lancement d'une tente

Tous les textes de la page. Copiez-les tels quels. La marque Névé, la tente, les refuges et les essais sont
inventés pour le cours ; les photos viennent d'Unsplash et ne montrent pas la tente Névé.

## La carte « La nuit » (palier 1)

- Titre de l'onglet : Névé - la carte d'une caractéristique
- Image : `images/nuit.webp`
- Texte alternatif : Une tente bleue et orange sous un ciel de nuit où les étoiles tracent des cercles
- Étiquette : La nuit
- Titre (`h2` dans `carte.html`, `h3` dans la mosaïque) : Une lumière douce, sans condensation
- Texte : La double paroi respire : au réveil, l'intérieur reste sec, même par -15 °C.
- Lien : L'essayer en refuge (il pointe vers `#essais`, la section des essais de la page)

## L'en-tête (palier 2)

- Titre de l'onglet : Névé - la tente des bivouacs d'hiver
- Marque (un lien vers `#haut`) : Névé
- Menu (`nav` avec `aria-label="Menu principal"`) : La tente (`#details`), Les essais (`#essais`)
- Bouton (un lien, classes `bouton bouton-petit`) : Précommander (`#precommande`)

## Le haut de la page (palier 2)

- Titre (`h1`) : Dormir au-dessus des nuages.
- Texte : Névé est une tente deux places de 890 g, faite pour les bivouacs d'hiver et montée en trois minutes.
  (Dans la solution, `890&nbsp;g` : une espace insécable, pour que le nombre et l'unité restent sur la même
  ligne. Une espace simple convient aussi.)
- Boutons : Précommander (`#precommande`, classe `bouton`) ; L'essayer en refuge (`#essais`, classes
  `bouton bouton-contour`)
- Image : `images/hero.webp` ; texte alternatif : Une petite tente éclairée de l'intérieur, au fond d'une vallée
  de montagne, à la nuit tombée, sous un sommet enneigé

## La mosaïque (palier 2) : titre « La tente, en détail »

Une liste de six cases (`li`, classe `case`). Dans cet ordre :

1. **La vedette** (classes `case case-vedette`) : la carte du palier 1, sans la classe `carte-seule`, avec un
   titre `h3`.
2. **Un chiffre** (classes `case case-chiffre`), deux paragraphes :
   - `890` puis l'unité `g` dans un `span` de classe `chiffre-unite` (paragraphe de classe `chiffre`) ;
   - Le poids complet, arceaux et sardines compris. (classe `chiffre-texte`)
3. **La toile** (classes `case case-haute`) : une carte, sans lien
   - Étiquette : La toile ; titre (`h3`) : Un tissu de 20 deniers
   - Texte : Enduit sur les deux faces, il ne laisse passer ni la neige ni le vent.
   - Image : `images/toile.webp` ; texte alternatif : Gros plan sur la toile grise d'une tente et sa corde orange tendue
4. **La case orange** (classes `case case-large case-accent`), deux paragraphes :
   - Deux arceaux croisés tiennent la tente debout dans des rafales à 80 km/h. (classe `accent-texte` ;
     `80&nbsp;km/h` dans la solution)
   - Essai en soufflerie, janvier 2026 (classe `accent-note`)
5. **Le sac** (classes `case case-large`) : une carte, avec la classe en plus `carte-cote`, sans lien
   - Étiquette : Le sac ; titre (`h3`) : Pliée, la taille d'une gourde
   - Texte : Elle se range sur le côté du sac à dos et sort la première au bivouac.
   - Image : `images/sac.webp` ; texte alternatif : Un sac à dos posé sur des rochers, en contre-jour au coucher du soleil
6. **Un chiffre** (classes `case case-large case-chiffre case-ligne` : à partir de 64rem, le chiffre et sa phrase
   côte à côte), deux paragraphes :
   - `3` puis l'unité `min` dans un `span` de classe `chiffre-unite` ;
   - Pour la monter seul, avec des gants : un arceau, quatre crochets, deux sardines.

## La précommande (palier 3)

- Section : identifiant `precommande`, classe `precommande` (après la section des essais)
- Titre (`h2`, classe `precommande-titre`) : Premières livraisons en février.
- Texte : Précommande sans paiement : nous vous écrivons quand votre tente part de l'atelier.
- Bouton : Précommander (il pointe vers `#haut`)
- Fond : `images/aube-large.webp` (une image de fond, en CSS : elle n'a pas de texte alternatif)

## Le pied de page (palier 2)

- Névé (classe `marque`)
- Névé est une marque inventée pour le cours : la tente, les refuges et les essais n'existent pas.
- Le crédit des photos, avec ses liens (copiez-le tel quel) : Photos : Niklas (https://unsplash.com/photos/v1r9oTqvMbo),
  Sarmat Batagov (https://unsplash.com/photos/lhr31vfIAF8), Konrad Nowacki (https://unsplash.com/photos/ek6Qjkto3TU),
  Joshua Woroniecki (https://unsplash.com/photos/u2Q_gr1Jfn4), Florian Schindler (https://unsplash.com/photos/aRMan3DN1xM)
  et Kimia Alavi (https://unsplash.com/photos/Ujxwl6kO7RM), sur Unsplash.

## Les week-ends d'essai (palier 2) : titre « L'essayer avant l'hiver »

Une `section` après la mosaïque, avant la précommande (identifiant `essais`, classe `essais`).

- Texte : Des refuges vous prêtent une Névé pour une nuit. Choisissez un week-end.
- Étiquette de la liste : Le samedi
- Choix (le 9 janvier 2027 choisi au départ) : 19 décembre 2026 (`2026-12-19`), 9 janvier 2027 (`2027-01-09`),
  23 janvier 2027 (`2027-01-23`), 6 février 2027 (`2027-02-06`), 13 mars 2027 (`2027-03-13`), 27 mars 2027 (`2027-03-27`)
- Pendant le chargement (palier 3) : Chargement des essais...
- Messages (écrits par `countMessage`, dans `logic.js`) : « 3 refuges vous prêtent une tente ce week-end, triés par date de fin. » ;
  « 1 refuge vous prête une tente ce week-end. » ; « Aucun essai ce week-end. Choisissez une autre date. »
- En cas d'erreur (palier 3) : Les essais n'ont pas pu être chargés. Rechargez la page.
- Chaque refuge du samedi choisi : sa vignette carrée (l'image de l'essai, texte alternatif vide : le nom
  à côté dit la même chose), son nom (`h3`), son lieu, puis « Jusqu'au 10 janvier 2027 ».
