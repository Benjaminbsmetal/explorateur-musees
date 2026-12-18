# Git : deux branches et un merge

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : créer des branches, y enregistrer des commits, puis les fusionner
dans `main` avec `git merge`. Uniquement des commandes vues en semaine 4 :
`git init`, `git add`, `git commit -m`, `git switch`, `git merge`,
`git log --oneline --graph --all`.

Vous travaillez dans un **dépôt d'essai**, `~/dwwm/essai-branches`, à côté de
`dwwm-tp` et jamais dedans. Le dossier de l'exercice, copié dans `dwwm-tp`,
ne reçoit que `bilan.md` : vous y collez l'historique, et les tests le lisent.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Lancez les tests depuis la copie :
   `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/git-merge-1`, puis
   `node --test partie-1.test.js`.

**Vous devez voir** : `fail 2`. C'est normal : `bilan.md` est vide.

## Le rappel : une branche, puis la fusion

Une **branche** est une ligne de travail à part : les commits faits dessus
ne touchent pas `main`. `git merge nom` fait entrer les commits de la branche
`nom` dans la branche où vous êtes. On se place donc d'abord sur la branche
qui **reçoit** (`git switch main`), puis on fusionne.

Deux cas :

- `main` n'a pas bougé depuis la création de la branche : Git avance
  simplement `main` (« Fast-forward ») ;
- `main` a reçu d'autres commits entre-temps : Git crée un **commit de fusion**,
  qui réunit les deux lignes (partie 2).

**L'erreur fréquente** : lancer `git merge` en étant sur la mauvaise branche,
par exemple sur `ajout-horaires` au lieu de `main`. Regardez toujours la
branche affichée dans l'invite, entre parenthèses (`(main)`), ou la première
ligne de `git status`, avant `git merge`.

## Partie 1 — Trois branches, de moins en moins d'aide (20 min)

### Étape 1 — Les commandes complètes, à taper puis à expliquer

Dans le terminal de VS Code (Git Bash sous Windows), une commande à la fois :

1. Créez le dépôt d'essai et entrez-y :

   ```bash
   mkdir -p ~/dwwm/essai-branches
   cd ~/dwwm/essai-branches
   git init
   ```

2. Créez le fichier `programme.md` (`touch programme.md`), ouvrez le dossier
   dans VS Code (`code .`), puis écrivez dans le fichier :

   ```markdown
   # Programme du Musée de la Boussole

   Une visite des boussoles anciennes.
   ```

3. Enregistrez ce premier état sur `main` :

   ```bash
   git add programme.md
   git commit -m "Ajoute le programme"
   ```

4. Créez la branche `ajout-horaires` et placez-vous dessus :
   `git switch -c ajout-horaires`
5. À la fin de `programme.md`, ajoutez une ligne vide, puis
   `Horaires : de 10 h à 18 h`. Enregistrez le fichier (Ctrl+S, ou Cmd+S sur Mac),
   puis le commit :

   ```bash
   git add programme.md
   git commit -m "Ajoute les horaires"
   ```

6. Revenez sur `main` : `git switch main`. Regardez `programme.md` dans
   VS Code : la ligne des horaires a disparu. Elle n'est que sur la branche.
7. Fusionnez la branche dans `main` : `git merge ajout-horaires`

**Vous devez voir** (les numéros de commit changent chez vous) :

```text
Mise à jour b78a821..788039b
Fast-forward
 programme.md | 2 ++
 1 file changed, 2 insertions(+)
```

et la ligne des horaires de retour dans `programme.md`.

Puis répondez à voix haute ou sur une feuille :

1. Après l'étape 6, la ligne des horaires est-elle perdue ?
2. Pourquoi Git écrit-il « Fast-forward » ?
3. À l'étape 7, sur quelle branche fallait-il être ?

<details>
<summary>Réponses</summary>

1. Non : elle est dans le commit de la branche `ajout-horaires` ;
   `main` ne l'avait pas encore.
2. `main` n'avait pas bougé depuis la création de la branche : Git a
   simplement avancé `main` jusqu'au commit de la branche.
3. Sur `main`, la branche qui reçoit.

</details>

### Étape 2 — Le même modèle, à trous

Recommencez avec une branche `ajout-tarifs`, qui ajoute à la fin de
`programme.md` une ligne vide, puis `Tarif : 8 euros`.
Complétez les commandes (les `___`) avant de les taper :

```text
git ___ -c ajout-tarifs
(modifiez programme.md dans VS Code, puis enregistrez)
git add ___
git commit -m "Ajoute le tarif"
git switch ___
git ___ ajout-tarifs
```

**Vous devez voir** : `Fast-forward`, et la ligne du tarif dans `programme.md`
sur `main`.

### Étape 3 — La consigne seule

Sur une branche `ajout-acces`, créez un **nouveau** fichier `acces.md`
(un titre `# Accès`, puis une ligne `Bus 4, arrêt Port.`), enregistrez-le
avec le message `"Ajoute l'accès"`, puis fusionnez la branche dans `main`.

Enfin, depuis `~/dwwm/essai-branches`, lancez
`git log --oneline --graph --all`, copiez toute la sortie et collez-la dans
`bilan.md` (votre copie, dans `dwwm-tp`), à la place de `(collez ici)`
de la partie 1.

**Vous devez voir**, dans le terminal : quatre commits sur une seule ligne,
le plus récent en haut, avec `(HEAD -> main, ajout-acces)`.

### Les tests de la partie 1

Depuis votre copie de l'exercice, lancez `node --test partie-1.test.js`.

**Réussi si** : `node --test partie-1.test.js` affiche `fail 0`.

### Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 10 par le numéro de la semaine en cours) :

```bash
git status
git add s10-exercices/soutien/git-merge-1
git commit -m "Soutien : deux branches et un merge, partie 1"
git push
```

Le dépôt d'essai, lui, n'est envoyé nulle part : il reste sur votre ordinateur.

## Partie 2 — Deux branches en même temps (10 min)

Cette fois, `main` va bouger pendant qu'une branche attend.
Dans `~/dwwm/essai-branches`, sur `main` :

1. Créez la branche `ajout-photos` ; ajoutez-y un fichier `photos.md`
   (une ligne suffit) et enregistrez-le en un commit
   `"Ajoute la page des photos"`. Revenez sur `main`.
2. Créez la branche `ajout-contact` **depuis `main`** ; ajoutez-y un fichier
   `contact.md` et enregistrez-le en un commit `"Ajoute la page de contact"`.
   Revenez sur `main`.
3. Fusionnez `ajout-photos`, puis `ajout-contact`.
4. Collez la sortie de `git log --oneline --graph --all` dans `bilan.md`,
   partie 2.

À la seconde fusion, `main` a bougé : Git crée un commit de fusion et ouvre
un éditeur pour son message, déjà écrit (`Merge branch 'ajout-contact'`).
Gardez-le : dans Vim (dans le terminal), appuyez sur Échap, tapez `:wq`,
puis Entrée ; si c'est un onglet de VS Code qui s'ouvre, fermez-le.

**Vous devez voir** : un dessin à deux lignes, qui se séparent (`|/`)
puis se rejoignent (`|\`) au commit de fusion.

```text
*   85ef6f7 (HEAD -> main) Merge branch 'ajout-contact'
|\
| * 20c3e11 (ajout-contact) Ajoute la page de contact
* | e44d56e (ajout-photos) Ajoute la page des photos
|/
* 7a04f98 (ajout-acces) Ajoute l'accès
```

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0`.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : deux branches et un merge, partie 2"`.

## Aides

1. **Le cours** : semaine 4, [l'historique et les commandes de base](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s04-environnement/jeudi.html)
   et [branches, Pull Requests et conflits](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s04-environnement/vendredi.html) ;
   la [fiche de révision de la semaine 4](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s04-environnement/revision.html) ;
   la fiche aide-mémoire Git du Drive partagé de la formation.
2. **L'IA** : CS50.ai. Demandez ce que fait une commande, ou ce que veut dire
   un message de Git, pas la suite de commandes à taper.
3. **MDN** : MDN ne documente pas Git ; la documentation de GitHub, en français :
   [À propos des branches](https://docs.github.com/fr/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-branches).
