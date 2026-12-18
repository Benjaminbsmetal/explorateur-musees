# Écrire le README de son projet

**Durée** : 30 minutes.
**But** : un `README.md` en anglais, clair, pour votre dépôt `explorateur-musees`.

Un README répond, dans l'ordre, aux questions que se pose quelqu'un
qui découvre votre dépôt : qu'est-ce que c'est ? que fait-il ?
comment le lancer ? comment le vérifier ? à qui doit-on les données ?
Vous n'avez pas à trouver le plan : il est dans `modele-README.md`.
Pour chaque partie, le modèle donne des questions et un début de phrase :
répondez aux questions, une ou deux phrases à chaque fois.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/semaine-09/soutien/` (remplacez 09 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/semaine-09/soutien/readme-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).

## Les étapes

1. **Lisez** `exemple-README.md` : le README rempli d'un autre petit projet,
   inventé. Repérez ses sept parties.
2. **Copiez le modèle** dans votre projet, en ligne de commande :

   ```bash
   cp modele-README.md ~/dwwm/explorateur-musees/README.md
   ```

   Si votre projet a déjà un `README.md`, ouvrez les deux côte à côte
   et gardez ce qui est déjà écrit, dans les bonnes parties.
3. **Remplissez** chaque partie, de haut en bas : remplacez chaque question
   par votre réponse, puis effacez les lignes qui commencent par `<!--`.
   Écrivez des phrases courtes : sujet, verbe, complément.
4. **La capture** : faites une capture de votre page, enregistrez-la dans
   `~/dwwm/explorateur-musees/docs/screenshot.png` (créez le dossier `docs`
   avec `mkdir docs`).
5. **Relisez** sur GitHub, après le push : le README s'affiche sous la liste des fichiers.

**Vous devez voir** : sur la page GitHub de votre dépôt, le titre, la description,
la liste des fonctionnalités, les commandes dans des blocs gris, la capture.

**Réussi si** : les sept parties sont remplies, aucune question du modèle ne reste,
et le README s'affiche correctement sur GitHub.

Le dépôt est public : aucun nom, aucune adresse, aucune donnée personnelle dans le README.

## Enregistrer et envoyer (2 min)

Cette fois, depuis votre projet :

```bash
cd ~/dwwm/explorateur-musees
git status
git add README.md docs
git commit -m "Add the README"
git push
```

## Aides

1. **Le cours** : semaine 8, [le lancement du projet n° 1](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/jeudi-apres-midi.html).
2. **L'IA** : CS50.ai. Écrivez votre phrase, puis demandez si elle est
   claire et correcte en anglais ; ne demandez pas d'écrire la partie.
3. **La documentation** : [À propos des README](https://docs.github.com/fr/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) (GitHub, en français).
