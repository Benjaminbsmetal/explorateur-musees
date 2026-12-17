# Guide de style : la Ligue du Préau

L'habillage d'une retransmission de sport à la télévision : une page gris clair, comme le béton d'un terrain,
et un grand bandeau bleu nuit d'un bord à l'autre, comme un tableau d'affichage ; des titres et des chiffres
dans une police étroite, des scores énormes, et une seule couleur vive, le jaune citron, pour ce qui compte :
le trait des panneaux, l'état « En direct », le titre des matchs, le bouton, la colonne des points.

## Couleurs

Les variables sont déjà écrites en haut de `style.css`. Contrastes vérifiés (WCAG AA : 4,5 au moins pour le
texte, 3 pour les grands textes et les contours).

| Variable | Valeur | Sert à | Contraste |
|---|---|---|---|
| `--couleur-beton` | `#e7eaee` | le fond de la page ; une ligne sur deux du tableau (palier 3) | - |
| `--couleur-blanc` | `#f8f9fb` | le fond de l'en-tête et du tableau (palier 2) | - |
| `--couleur-nuit` | `#0b1630` | le texte sur le clair et sur le jaune ; le bandeau, les en-têtes du tableau, le panneau du terrain ; le contour au focus sur le clair | 14,9 sur le béton, 17,0 sur le blanc, 14,0 sur le jaune |
| `--couleur-surface` | `#16264a` | le fond des cartes | - |
| `--couleur-trait` | `#2a3f6b` | les filets des cartes ; le fond de l'étiquette d'état | décoratif |
| `--couleur-filet` | `#c5ccd8` | les filets du tableau ; le trait du pied de page | décoratif |
| `--couleur-texte` | `#eef2fa` | le texte sur le bleu ; le contour au focus du bouton | 16,0 sur la nuit, 13,3 sur une carte, 9,3 sur l'étiquette |
| `--couleur-doux` | `#a3b3d1` | sur le bleu : le titre des cartes, la règle, le texte de l'introduction et du terrain | 8,5 sur la nuit, 7,0 sur une carte |
| `--couleur-gris` | `#4a5670` | sur le clair : la légende, le rang, le pied de page | 6,1 sur le béton, 7,0 sur le blanc |
| `--couleur-citron` | `#e4ec5c` | le trait des panneaux, l'étiquette « En direct », le titre des matchs, le bouton, le bloc « 3x3 », la colonne des points, les liens du menu au survol | 14,0 sur la nuit, 11,7 sur une carte |

Sur le jaune citron (étiquette « En direct », titre des matchs, bouton plein, points), le texte est bleu nuit :
contraste 14,0. Le jaune citron ne sert jamais de couleur de texte sur le clair (contraste trop faible).

## Polices

Les quatre `@font-face` sont déjà écrits en haut de `style.css` (dossier `fonts/`, licence `OFL.txt`).

- **Barlow** (`"Barlow"`) : le texte ; 400 (normal) et 600 (semi-gras : les noms des équipes, le menu).
- **Barlow Condensed** (`"Barlow Condensed"`), une police étroite : les titres, les scores, l'étiquette, le
  bouton, les chiffres du tableau ; 600 (semi-gras) et 700 (gras). Étroite, elle fait tenir de très grands
  chiffres dans peu de place, comme sur un écran de télévision.

Polices de secours : `sans-serif`.

## Tailles

| Élément | Téléphone | À partir de 48rem (768 px) |
|---|---|---|
| texte | 1rem (16 px), interligne 1.5 | pareil |
| nom de la ligue | Barlow Condensed 700, 1.5rem | pareil |
| grand titre (`h1`) | Barlow Condensed 700, 3.25rem, interligne 1 | 5rem ; 6.5rem et 50rem de large au plus à partir de 64rem (deux lignes) |
| texte de l'introduction | 1.125rem, couleur douce, 34rem de large au plus | à gauche ; le bouton à droite, alignés en bas |
| titre des matchs (`h2`) | Barlow Condensed 700, 1.5rem, bloc jaune citron, texte bleu nuit | pareil |
| photo du terrain | 12rem de haut, toute la largeur de la fenêtre | 18rem |
| titre de section (`h2`) | Barlow Condensed 700, 2.25rem, interligne 1 | pareil |
| étiquette d'état | Barlow Condensed 600, 1rem | pareil |
| titre d'une carte | Barlow Condensed 600, 1.25rem, couleur douce | pareil |
| nom d'une équipe | Barlow 600, 1.125rem | pareil |
| score | Barlow Condensed 700, 3.25rem, interligne 1.1 | pareil |
| règle du match | 0.9375rem, couleur douce | pareil |
| bouton | Barlow Condensed 600, 1.125rem | pareil |
| en-têtes du tableau | Barlow Condensed 600, couleur douce, centrés (« Club » à gauche) | pareil |
| nom d'un club | Barlow 600, 0.9375rem | 1rem |
| chiffres du tableau | Barlow Condensed 600, 1.25rem, centrés | pareil |
| points | Barlow Condensed 700, 1.75rem, bleu nuit, dans une colonne jaune citron | pareil |
| titre du terrain (`h3`) | Barlow Condensed 700, 1.5rem | pareil |
| pied de page | 0.875rem, couleur douce | pareil |

## Espaces et formes

- `--espace-petit` : 0.5rem (8 px) ; `--espace-moyen` : 1rem (16 px) ; `--espace-grand` : 2rem (32 px).
- **Conteneur** (`.conteneur`) : 72rem de large au plus, centré ; 1rem à gauche et à droite (2rem à partir de
  48rem). Le nom de la ligue, le grand titre, les cartes et le classement commencent tous au même bord.
- **D'un bord à l'autre** : l'en-tête, le bandeau bleu nuit et la photo du terrain ; leur contenu est dans un
  conteneur.
- **Coins droits partout**, aucune ombre : des panneaux de télévision.
- **Cartes** : fond `--couleur-surface`, texte `--couleur-texte`, trait jaune citron de 6px à gauche. Une carte
  seule (palier 1) fait 24rem de large au plus.
- **Étiquette d'état** : un bloc aussi large que son texte (`inline-block`), fond `--couleur-trait` ; en direct,
  fond jaune citron et texte bleu nuit.
- **Équipes** : le nom à gauche, le score à droite, sur la même ligne de base, un filet de 1px au-dessus.
- **Bouton** : bord de 2px jaune citron, texte jaune citron, sans soulignement ; au survol et au focus, fond
  jaune citron et texte bleu nuit ; au focus, en plus, un contour de 3px `--couleur-texte`, à 3px du bouton.
- **En-tête** (palier 2) : collé en haut, fond `--couleur-blanc`, trait bleu nuit de 3px en dessous ; les liens
  du menu en semi-gras, sans soulignement, sur un bloc jaune citron au survol et au focus ; au focus, en plus, le
  contour de 3px bleu nuit des liens sur fond clair.
- **Bandeau du direct** (palier 2) : fond bleu nuit, texte `--couleur-texte` ; le titre des matchs en bloc jaune,
  posé sur les cartes ; les trois cartes collées, 2px entre elles ; sur une ligne à partir de 48rem, de même
  largeur et de même hauteur.
- **Tableau** (palier 2) : toute la largeur, fond `--couleur-blanc`, `border-collapse: collapse`, un filet de 1px
  sous chaque case ; les en-têtes des colonnes sur fond bleu nuit, texte `--couleur-texte` ; la colonne des
  points sur fond jaune citron ; à partir de 64rem (1024 px), le tableau (2 parts) et le terrain (1 part) côte à
  côte.
- **Panneau du terrain** : fond bleu nuit, texte `--couleur-texte`, trait jaune citron de 6px à gauche ; la
  photo en haut, 14rem de haut.
- **Animations** : seules les couleurs bougent, en 160 ms (`ease`) : le bouton, les liens du menu, la liste ; retirées avec
  `prefers-reduced-motion: reduce`.
- **Suivre une équipe** (palier 2) : sur un téléphone, l'étiquette, la liste et la phrase l'une sous l'autre,
  8 px entre elles ; à partir de 48rem, sur une ligne (Flexbox, avec retour à la ligne), 16 px entre elles ;
  2rem sous le bloc. L'étiquette : Barlow Condensed 600, 1.25rem. La liste : coins droits, bord de 2px bleu
  nuit, fond `--couleur-blanc`, texte bleu nuit en Barlow 600, 1rem, 2.75rem de haut au moins ; au survol et à
  l'appui, fond jaune citron (transition de 160 ms) ; au focus, le contour de 3px bleu nuit, à 3px. La phrase :
  un bandeau comme au bas d'un écran de télévision, fond bleu nuit, texte `--couleur-texte`, trait jaune citron
  de 6px à gauche, Barlow Condensed 600, 1.25rem.
- **La ligne suivie** (palier 2) : un cadre bleu nuit de 3px autour de la ligne (en haut et en bas de chaque
  case, à gauche du rang, à droite des points), le texte en gras (700), le rang en bleu nuit.
- **Palier 3** : une ligne sur deux du tableau, fond `--couleur-beton` ; les lignes des deux équipes en direct,
  fond bleu nuit et texte `--couleur-texte` (le rang aussi) ; la colonne des points reste jaune ; si l'équipe
  suivie joue, son cadre passe en jaune citron, pour rester visible sur le bleu nuit.
