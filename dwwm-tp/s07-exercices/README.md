# Exercices de soutien

Ce dépôt contient les exercices de soutien de la formation.
Chaque exercice est un dossier de `exercices/` : une consigne (`README.md`),
des fichiers de départ et des tests.

Votre numéro vous a été donné en séance. Le dossier de votre numéro
(`E01/` à `E19/`) contient un fichier par semaine (`s07.md`…) :
il liste vos exercices, avec un lien vers chacun.

## 1. Cloner le dépôt (une seule fois)

Dans le terminal de VS Code (Git Bash sous Windows) :

1. Allez dans votre dossier de formation : `cd ~/dwwm`
2. Clonez le dépôt :

   ```bash
   git clone https://github.com/dwwm2627/dwwm-soutien.git
   ```

**Vous devez voir** : un dossier `~/dwwm/dwwm-soutien`, à côté de `dwwm-tp`.

## 2. Récupérer les exercices (chaque mercredi matin)

1. Allez dans le dossier : `cd ~/dwwm/dwwm-soutien`
2. Récupérez les nouveaux exercices : `git pull`
3. Ouvrez le fichier de la semaine dans le dossier de votre numéro,
   par exemple `E07/s07.md`.

**Vous devez voir** : la liste de vos exercices de la semaine.

## 3. Travailler sur un exercice

Ne modifiez rien dans `dwwm-soutien` : travaillez dans votre dépôt `dwwm-tp`.

1. Créez le dossier de soutien de la semaine (ici, la semaine 07) :

   ```bash
   mkdir -p ~/dwwm/dwwm-tp/semaine-07/soutien
   ```

2. Copiez l'exercice (ici, `flexbox-1`) :

   ```bash
   cp -r ~/dwwm/dwwm-soutien/exercices/flexbox-1 ~/dwwm/dwwm-tp/semaine-07/soutien/
   ```

3. Ouvrez la copie dans VS Code et suivez son `README.md`.
4. Enregistrez et envoyez votre travail comme d'habitude :
   `git status`, `git add`, `git commit -m "…"`, `git push`, depuis `~/dwwm/dwwm-tp`.

**Vous devez voir** : votre commit sur GitHub, dans votre dépôt `dwwm-tp`.

## Si `git pull` refuse de se lancer

Cela arrive quand un fichier de `dwwm-soutien` a été modifié.
Votre travail est dans `dwwm-tp` : vous ne perdez rien.

1. Annulez les modifications du dossier : `git restore .`
2. Relancez : `git pull`
