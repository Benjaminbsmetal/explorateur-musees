# Contenu : la Ligue du Préau

Tous les textes de la page. Copiez-les tels quels. La Ligue du Préau, ses six équipes et son terrain sont
inventés pour le cours.

## La carte d'un match (palier 1)

- Titre de la page (`h1`, déjà écrit dans `carte.html`) : Ce soir, rue des Tilleuls
- État : En direct (avec la classe `statut-direct`)
- Titre de la carte : Match de 19:30, terrain B
- Première équipe : Les Martinets, score 12
- Seconde équipe : Les Lucioles, score 9
- Règle : Premier à 21 points, ou fin après 10 minutes de jeu.
- Lien : Voir le classement (il pointe vers `#classement`, le tableau de la page)

## L'en-tête (palier 2)

- Dans un `div` de classes `conteneur entete-contenu`
- Nom du site : Ligue du Préau, suivi du bloc « 3x3 » (un `span` de classe `entete-badge`)
- Menu (`nav` avec `aria-label="Menu principal"`) : Ce soir (`#matchs`), Classement (`#classement`)

## Le bandeau du direct (palier 2)

Un `div` de classe `bande`, qui contient l'introduction, puis les matchs du soir.

### L'introduction : une `section` de classes `conteneur intro`

- Titre (`h1`) : Trois matchs ce soir, rue des Tilleuls.
- Puis un `div` de classe `intro-bas`, avec :
  - le texte (classe `intro-texte`) : Six équipes de quartier, en 3 contre 3 : premier à 21 points, ou fin après 10 minutes. Coup d'envoi à 19:00.
  - le bouton, dans un paragraphe de classe `intro-bouton` : Voir le classement (le lien de la carte, même classe
    `carte-lien`, vers `#classement`)

### Les matchs du soir : titre « Les matchs du soir » (`h2` de classe `titre-direct`)

Une `section` de classe `conteneur`, identifiant `matchs`. Chaque match est une carte, comme au palier 1, **sans** la règle ni le
lien ; son titre devient un `h3`. Seul le match en direct a la classe `statut-direct`.

| État | Titre | Première équipe | Score | Seconde équipe | Score |
|---|---|---|---|---|---|
| Terminé | Match de 19:00, terrain A | Les Grues | 21 | Les Hiboux | 17 |
| En direct | Match de 19:30, terrain B | Les Martinets | 12 | Les Lucioles | 9 |
| Coup d'envoi à 20:00 | Match de 20:00, terrain A | Les Ricochets | 0 | Les Cigales | 0 |

## La photo du terrain (palier 2)

Après le bandeau, d'un bord à l'autre de la page : une `img` de classe `photo-terrain`.

- Image : `images/lignes.webp` (une photo, 1280 x 427)
- Texte alternatif : Les lignes blanches et jaunes d'un terrain de basket en plein air, sur un sol bleu

## Le classement (palier 2) : titre « Le classement »

Une `section` de classe `conteneur`, identifiant `classement`.

Le tableau est **fourni tout écrit** dans `tableau.html` (et son style dans `tableau.css`) : à lire, pas à écrire.
Pour mémoire, ce qu'il contient :

- Légende du tableau : Après la 7e journée : 2 points par victoire, 1 point par défaite.
- En-têtes des colonnes : Rang, Club (classe `col-club`), Joués, Gagnés, Perdus, Points
- Chaque ligne : le rang dans un `td` de classe `rang`, le club dans un `th scope="row"`, puis trois `td`, et
  les points dans un `td` de classe `points`.

| Rang | Club | Joués | Gagnés | Perdus | Points |
|---|---|---|---|---|---|
| 1 | Les Martinets | 7 | 6 | 1 | 13 |
| 2 | Les Lucioles | 7 | 5 | 2 | 12 |
| 3 | Les Grues | 7 | 4 | 3 | 11 |
| 4 | Les Ricochets | 7 | 3 | 4 | 10 |
| 5 | Les Cigales | 7 | 2 | 5 | 9 |
| 6 | Les Hiboux | 7 | 1 | 6 | 8 |

## Suivre une équipe (palier 2)

Dans la section du classement, entre le titre « Le classement » et le `div` de classe `classement` : un `div` de
classe `suivi`, avec :

- l'étiquette (`label` de classe `suivi-label`, reliée à la liste par `for="equipe"`) : Suivre une équipe
- la liste (`select` de classe `suivi-liste`, identifiant `equipe`), sept choix (`option`) :

| Texte | `value` |
|---|---|
| Aucune | (vide : `value=""`) |
| Les Martinets | `martinets` |
| Les Lucioles | `lucioles` |
| Les Grues | `grues` |
| Les Ricochets | `ricochets` |
| Les Cigales | `cigales` |
| Les Hiboux | `hiboux` |

- la phrase (paragraphe de classe `suivi-texte`, identifiant `suivi-texte`, avec `aria-live="polite"`) :
  Aucune équipe suivie : choisissez un club dans la liste.

Chaque ligne du `tbody` du tableau fourni a déjà son `data-equipe`, les mêmes valeurs que la liste
(`martinets`, `lucioles`, `grues`, `ricochets`, `cigales`, `hiboux`).

## Le terrain (palier 2), à côté du tableau

- Un `aside` de classe `terrain`
- Image : `images/panier.webp` (une photo, 1000 x 1000)
- Texte alternatif : Un panier de basket et son filet, éclairés la nuit devant un grillage
- Titre (`h3`) : Le terrain
- Texte : La ligue est née sous le préau de l'ancienne école. Elle joue aujourd'hui dans la cour, en plein air : deux demi-terrains éclairés jusqu'à 22:00, entrée libre.

## Le pied de page (palier 2)

Dans un `div` de classe `conteneur` :

- La Ligue du Préau, ses six équipes et son terrain sont inventés pour le cours.
- Photos : Ivan Rohovchenko et Benoit Roy, sur Unsplash. (Les deux noms sont des liens vers la page de
  leur photo, adresses dans `CREDITS.md`.)
- Polices : Barlow et Barlow Condensed, The Barlow Project Authors, licence SIL Open Font License 1.1.
  (Les deux noms sont des liens vers la page de la police, adresses dans `CREDITS.md`.)

## En direct ? (palier 3)

- Textes de l'étiquette : `En direct` ; `Terminé` ; `Coup d'envoi à 20:00` (l'heure du coup d'envoi du match).
- Après le nom d'un club en direct, dans le tableau : ` (direct)`, avec l'espace devant.
- Les identifiants à ajouter : `data-match` sur chaque carte (`match-1`, `match-2`, `match-3`, dans l'ordre de
  `matchs.js`) ; les lignes du tableau ont déjà leur `data-equipe` (palier 2).
