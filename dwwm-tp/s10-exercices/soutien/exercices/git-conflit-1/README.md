# Git : plusieurs branches et un conflit à résoudre

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : provoquer un conflit de fusion entre deux branches, le lire,
le résoudre, puis fusionner plusieurs branches dont une seule entre en conflit.
Uniquement des commandes vues en semaine 4 : `git init`, `git add`,
`git commit -m`, `git switch`, `git merge`, `git status`,
`git log --oneline --graph --all`.

Vous travaillez dans un **dépôt d'essai**, `~/dwwm/essai-conflit`, à côté de
`dwwm-tp` et jamais dedans. Le dossier de l'exercice, copié dans `dwwm-tp`,
ne reçoit que `bilan.md` : vous y collez l'historique et le fichier final,
et les tests le lisent.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Lancez les tests depuis la copie :
   `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/git-conflit-1`, puis
   `node --test partie-1.test.js`.

**Vous devez voir** : `fail 3`. C'est normal : `bilan.md` est vide.

## Le rappel : le conflit de fusion

Deux branches modifient **la même ligne** d'un fichier : au moment de
`git merge`, Git ne sait pas laquelle garder. Il s'arrête et écrit les deux
versions dans le fichier, entre des **marqueurs** :

```text
<<<<<<< HEAD
la ligne de la branche où vous êtes (main)
=======
la ligne de la branche que vous fusionnez
>>>>>>> nom-de-la-branche
```

C'est **vous** qui décidez : vous écrivez la bonne version, vous effacez les
trois marqueurs, puis `git add` et `git commit -m` enregistrent la fusion.

**L'erreur fréquente** : laisser un marqueur dans le fichier (souvent la ligne
`=======`). Git l'enregistre sans rien dire, et le fichier est cassé.
Avant `git add`, cherchez `<<<`, `===` et `>>>` dans le fichier
(Ctrl+F, ou Cmd+F sur Mac).

## Partie 1 — Un conflit, de moins en moins d'aide (20 min)

### Étape 1 — Les commandes complètes : préparer le conflit

Dans le terminal de VS Code (Git Bash sous Windows), une commande à la fois :

1. Créez le dépôt d'essai et entrez-y :

   ```bash
   mkdir -p ~/dwwm/essai-conflit
   cd ~/dwwm/essai-conflit
   git init
   touch affiche.md
   code .
   ```

2. Écrivez dans `affiche.md`, puis enregistrez le fichier :

   ```markdown
   # Cartes du ciel
   Salle 1

   Une exposition de cartes anciennes du ciel.

   Entrée libre
   ```

3. Enregistrez ce premier état sur `main` :
   `git add affiche.md`, puis `git commit -m "Ajoute l'affiche"`.
4. Première branche : `git switch -c titre-court`. Remplacez la première ligne
   par `# Le ciel`, enregistrez, puis
   `git add affiche.md` et `git commit -m "Raccourcit le titre"`.
5. Revenez sur `main` : `git switch main`.
6. Seconde branche, depuis `main` : `git switch -c titre-long`. Remplacez la
   première ligne par `# Cartes du ciel et des étoiles`, enregistrez, puis
   `git add affiche.md` et `git commit -m "Allonge le titre"`.
7. Revenez sur `main`, puis fusionnez la première branche :
   `git switch main`, puis `git merge titre-court`.

**Vous devez voir** : `Fast-forward` ; le titre est devenu `# Le ciel`.

Puis répondez à voix haute ou sur une feuille :

1. Quelle ligne les deux branches ont-elles modifiée ?
2. Que va faire Git si vous fusionnez maintenant `titre-long` ?

<details>
<summary>Réponses</summary>

1. La même : la première ligne, le titre.
2. Il ne sait pas quel titre garder : il va s'arrêter sur un conflit.

</details>

### Étape 2 — Résoudre le conflit, à trous

1. Fusionnez la seconde branche : `git merge titre-long`

   **Vous devez voir** :

   ```text
   Fusion automatique de affiche.md
   CONFLIT (contenu) : Conflit de fusion dans affiche.md
   La fusion automatique a échoué ; réglez les conflits et validez le résultat.
   ```

2. Lancez `git status` : il liste `affiche.md` dans les « chemins non fusionnés ».
3. Ouvrez `affiche.md` dans VS Code : les deux titres sont entre les marqueurs.
   Gardez le titre long, `# Cartes du ciel et des étoiles`, et effacez
   l'autre titre et les trois lignes de marqueurs. Enregistrez.
4. Complétez les deux commandes (les `___`), puis tapez-les :

   ```text
   git ___ affiche.md
   git ___ -m "Résout le conflit du titre"
   ```

**Vous devez voir** : `git status` affiche « rien à valider, la copie de
travail est propre ».

### Étape 3 — La consigne seule

1. Vérifiez qu'aucun marqueur ne reste dans `affiche.md`.
2. Depuis `~/dwwm/essai-conflit`, lancez `git log --oneline --graph --all`.
3. Dans `bilan.md` (votre copie, dans `dwwm-tp`), partie 1 : collez la sortie
   de la commande, puis tout le contenu de `affiche.md`, chacun à la place
   d'un `(collez ici)`.

**Vous devez voir**, dans le terminal : deux lignes qui se séparent puis se
rejoignent au commit « Résout le conflit du titre ».

### Les tests de la partie 1

Depuis votre copie de l'exercice, lancez `node --test partie-1.test.js`.

**Réussi si** : `node --test partie-1.test.js` affiche `fail 0`.

### Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 10 par le numéro de la semaine en cours) :

```bash
git status
git add s10-exercices/soutien/git-conflit-1
git commit -m "Soutien : un conflit de fusion, partie 1"
git push
```

Le dépôt d'essai, lui, n'est envoyé nulle part : il reste sur votre ordinateur.

## Partie 2 — Trois branches, un seul conflit (10 min)

Dans `~/dwwm/essai-conflit`, sur `main`, créez trois branches, **chacune
depuis `main`** (revenez sur `main` avant chaque `git switch -c`), avec un
commit chacune :

| Branche | Modification de `affiche.md` | Message du commit |
|---|---|---|
| `horaires` | une nouvelle ligne `Ouvert de 10 h à 18 h`, juste sous la phrase de l'exposition | `"Ajoute les horaires"` |
| `prix` | la dernière ligne devient `Entrée : 5 euros` | `"Ajoute le prix"` |
| `gratuit-enfants` | la dernière ligne devient `Entrée libre pour les enfants` | `"Rend l'entrée libre pour les enfants"` |

Puis, sur `main`, fusionnez les trois branches, dans cet ordre :
`horaires`, `prix`, `gratuit-enfants`.

1. Avant chaque fusion, prédisez à voix haute : « Fast-forward »,
   « commit de fusion » ou « conflit » ?
2. Quand Git ouvre un éditeur pour le message d'un commit de fusion, gardez
   le message proposé : dans Vim (dans le terminal), appuyez sur Échap,
   tapez `:wq`, puis Entrée ; si c'est un onglet de VS Code, fermez-le.
3. Au conflit, gardez **les deux informations** sur une seule ligne :
   `Entrée : 5 euros, libre pour les enfants`. Enregistrez la résolution
   avec le message `"Résout le conflit de l'entrée"`.
4. Dans `bilan.md`, partie 2 : collez la sortie de
   `git log --oneline --graph --all`, puis tout le contenu de `affiche.md`.

<details>
<summary>Indice — les trois fusions</summary>

`horaires` : `main` n'a pas bougé, « Fast-forward ».
`prix` : `main` a reçu les horaires, mais `prix` modifie une autre ligne :
commit de fusion, sans conflit. `gratuit-enfants` : même ligne que `prix` :
conflit.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : un conflit de fusion, partie 2"`.

## Aides

1. **Le cours** : semaine 4, [branches, Pull Requests et conflits](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s04-environnement/vendredi.html)
   (« Apport 2 — Les conflits ») ; la
   [fiche de révision de la semaine 4](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s04-environnement/revision.html) ;
   la fiche « Lire un message d'erreur » du cours, section Git (le message
   qui annonce un conflit) ; la fiche aide-mémoire Git du Drive partagé
   de la formation.
2. **L'IA** : CS50.ai. Demandez ce que veut dire un message de Git ou un
   marqueur, pas la suite de commandes à taper.
3. **MDN** : MDN ne documente pas Git ; la documentation de GitHub, en français :
   [À propos des conflits de fusion](https://docs.github.com/fr/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts).
