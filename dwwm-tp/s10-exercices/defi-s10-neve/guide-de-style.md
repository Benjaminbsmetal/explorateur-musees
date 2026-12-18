# Guide de style : Névé, la page de lancement d'une tente

La page d'un produit technique, la nuit en altitude : un fond graphite, de grandes photos, des chiffres en
police à chasse fixe et une seule couleur vive, l'orange des balises, pour ce qui compte : les boutons, la
case orange, les unités des chiffres, le soulignement des liens et le focus du clavier.

## Couleurs

Les variables sont déjà écrites en haut de `style.css`. Contrastes vérifiés (WCAG AA).

| Variable | Valeur | Sert à | Contraste |
|---|---|---|---|
| `--couleur-fond` | `#101317` | le fond de la page (graphite) ; le fond de la liste des samedis | - |
| `--couleur-surface` | `#191e24` | le fond des cases, des cartes et des lignes des essais | - |
| `--couleur-trait` | `#2c343d` | les bords fins des cases et du panneau des essais ; le trait du pied de page | décoratif |
| `--couleur-contour` | `#66727d` | le bord du bouton « L'essayer en refuge » | 3,8 sur le fond |
| `--couleur-texte` | `#eef2f4` | le texte (blanc glacier) | 16,5 sur le fond, 14,9 sur une case |
| `--couleur-doux` | `#a3aeb8` | les phrases, les étiquettes, le menu, le pied de page ; le bord de la liste | 8,3 sur le fond, 7,4 sur une case |
| `--couleur-accent` | `#ff6b35` | les boutons, la case orange, les unités, les dates de fin, le soulignement, le focus | 6,6 sur le fond, 5,9 sur une case |
| `--couleur-sur-accent` | `#101317` | le texte sur l'orange (boutons, case orange) | 6,6 sur l'orange |

## Polices

Deux polices, dans le dossier `fonts/`, déjà déclarées en haut de `style.css` (`@font-face`) :

- **Instrument Sans** (`InstrumentSans-Variable-latin.woff2`) : le texte et les titres, en normal (400),
  semi-gras (600) et gras (700) ;
- **Geist Mono** (`GeistMono-Variable-latin.woff2`), police à chasse fixe : les étiquettes, les chiffres,
  la note de la case orange, l'étiquette de la liste et les dates de fin.

Polices de secours : `sans-serif` et `monospace`. Licences : `fonts/OFL-InstrumentSans.txt` et
`fonts/OFL-GeistMono.txt`.

## Tailles

| Élément | Téléphone | À partir de 48rem (768 px) | À partir de 64rem (1024 px) |
|---|---|---|---|
| texte | 1.0625rem (17 px), interligne 1.55 | pareil | pareil |
| marque « Névé » | 1.5rem, gras (700), lettres resserrées (-0.03em) | pareil | pareil |
| grand titre (`h1`) | 2.75rem (44 px), 600, interligne 1.02, lettres -0.045em | 4rem (64 px) | 4.25rem (68 px) |
| texte sous le grand titre | 1.15rem, gris doux, 34ch de large au plus (`ch` : la largeur d'un caractère) | pareil | pareil |
| photo du haut | 24rem de haut | 30rem | 34rem, dans la colonne de droite |
| titre de section | 2rem (32 px), interligne 1.1, lettres -0.03em | pareil | pareil |
| étiquette d'une carte | Geist Mono 0.85rem | pareil | pareil |
| titre d'une carte | 1.35rem, interligne 1.2, lettres -0.02em | pareil | pareil |
| photo d'une carte | 15rem de haut (16rem pour la carte seule du palier 1) | pareil | toute la hauteur qui reste dans la case |
| chiffre (890, 3) | Geist Mono 4.5rem, 500, interligne 1, lettres -0.06em ; unité : 0.4em, en orange | pareil | 6rem ; le 3 : 11rem, à gauche de sa phrase |
| texte de la case orange | 1.75rem, 600, interligne 1.15 | pareil | 1.6rem |
| grande phrase de la précommande (palier 3) | 2.75rem, interligne 1.02, lettres -0.045em | 4rem | pareil |
| pied de page | 0.9rem, gris doux | pareil | pareil |

## Espaces et formes

- `--espace-s` : 0.5rem (8 px) ; `--espace-m` : 1rem (16 px) ; `--espace-l` : 2rem (32 px) ;
  `--espace-xl` : 4rem (64 px). Contenu de la page : 80rem de large au plus, 1rem d'air sur les côtés
  (2rem à partir de 48rem).
- **Arrondis** : les cases, les cartes, la photo du haut, le panneau des essais et le bandeau de la précommande
  ont des coins de 1.25rem (`--rayon`) ; les boutons et la liste des samedis sont en **pilule**
  (`border-radius: 999px`) ; les vignettes des essais : 0.75rem.
- **Cases** : fond `--couleur-surface`, bord de 1px `--couleur-trait`, ce qui dépasse est caché (`overflow: hidden`).
  Aucune ombre.
- **Boutons** : orange plein, texte graphite, semi-gras, bord de 2px orange ; au survol, fond transparent et texte
  orange. Bouton « contour » : fond transparent, bord gris `--couleur-contour` ; au survol, bord blanc glacier.
- **Liens** : la couleur du texte autour, soulignés d'un trait orange ; le lien d'une carte devient orange au survol.
- **Focus du clavier** : un contour de 3px orange, à 3px de l'élément, sur les liens, les boutons et la liste.
- **Animations** : discrètes, 200 ms pour les couleurs (liens, boutons, menu, bord de la liste des samedis) ; au palier 3, 250 ms pour la photo
  d'une carte de la mosaïque, qui grossit de 4 % au survol de la carte ; toutes retirées avec
  `prefers-reduced-motion: reduce`.
- **Mise en page (palier 2)**, mobile first :
  - téléphone : une colonne ; le menu est caché (le bouton « Précommander » suffit) ;
  - à partir de 48rem : le menu apparaît ; la mosaïque a deux colonnes, la vedette et les cases larges
    s'étendent sur les deux ; le panneau des essais a deux colonnes (1fr et 1.4fr ; 1fr et 1.6fr à partir de 64rem ; déjà écrit dans `essais.css`) ;
  - à partir de 64rem : le haut de la page a deux colonnes (texte en bas à gauche, photo à droite) ; la mosaïque
    a quatre colonnes et des rangées de 19rem : la vedette sur deux colonnes et deux rangées, la toile sur deux
    rangées, la case orange sur une seule colonne, la carte du sac avec sa photo à gauche et son texte à droite,
    le chiffre 3 et sa phrase côte à côte, alignés en bas (classe `case-ligne`, Flexbox en ligne).
- **Précommande (palier 3)** : un bandeau aux coins de 1.25rem ; fond : `images/aube-large.webp`, qui remplit le
  bandeau (`cover`), placée à `center 70%` (la mer de nuages et le soleil), sous un dégradé graphite de gauche à
  droite (85 %, puis 65 % à 22rem, puis transparent à 50rem). Contraste du blanc glacier sur le point le plus clair
  derrière le texte : 12,2 pour la phrase, 3,1 pour la grande phrase (grand texte, 3 suffit), 7,4 sur un téléphone.
- **Essais (palier 2, style fourni dans `essais.css`)** : chaque refuge sur une ligne au fond `--couleur-surface`,
  aux coins de 1rem ; une vignette carrée de 5rem (6rem à partir de 64rem, au palier 3), puis le nom (1.1rem), le
  lieu (gris doux) et la date de fin (Geist Mono, orange). La liste des samedis : bord gris doux, blanc glacier au
  survol (200 ms), contour orange au clavier. Aucun essai : la phrase dans un cadre en pointillés gris
  (`--couleur-contour`). Au palier 3 : pendant le chargement, la liste est grisée ; si le chargement échoue, la
  phrase d'erreur est dans un cadre orange.
