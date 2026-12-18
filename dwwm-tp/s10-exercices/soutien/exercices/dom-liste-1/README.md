# Afficher une liste dans la page : createElement, textContent, append

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : afficher un tableau dans la page, un `<li>` par élément,
avec la logique dans `logic.js` (testée) et l'affichage dans `app.js`.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/dom-liste-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `index.html` avec Live Preview (clic droit sur le fichier,
   *Show Preview*), puis ouvrez la console du navigateur (touche F12).
5. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : le titre et deux boutons, une liste vide ; `fail 2`
dans le terminal. C'est normal : rien n'est encore écrit.

## Le rappel : trois gestes pour chaque élément

Pour ajouter un élément à la page, toujours les mêmes trois gestes :

1. **créer** l'élément : `document.createElement('li')` ;
2. lui donner son **texte** : `item.textContent = …` ;
3. l'**ajouter** dans la page, à la fin d'un parent : `list.append(item)`.

Un élément créé mais pas ajouté n'apparaît pas : il existe seulement
dans le code.

**L'erreur fréquente** : oublier `list.append(item)`. Aucun message d'erreur,
mais la liste reste vide. Si la liste est vide, cherchez d'abord la ligne
`append`.

## Partie 1 — De moins en moins d'aide (20 min)

### Étape 1 — Le code complet, à taper puis à expliquer

1. Dans `logic.js`, remplacez la fonction `exhibitionLabel` par ce code
   (tapez aussi les commentaires) :

   ```js
   // Le texte d'une exposition : son titre et sa salle
   export function exhibitionLabel(exhibition) {
     // On renvoie un texte, sans toucher à la page
     return `${exhibition.title} - salle ${exhibition.room}`;
   }
   ```

2. Dans `app.js`, sous la ligne `// Step 1 - TODO…`, tapez cette boucle :

   ```js
   // Un tour par exposition du tableau
   for (const exhibition of EXHIBITIONS) {
     // On crée un élément li
     const item = document.createElement('li');
     // Son texte : le titre et la salle, calculé par la logique
     item.textContent = exhibitionLabel(exhibition);
     // On ajoute le li à la fin de la liste
     list.append(item);
   }
   ```

**Vous devez voir** : cinq expositions dans la page, de
« Cartes du ciel - salle 1 » à « Automates - salle 2 ».

Puis répondez à voix haute ou sur une feuille :

1. Combien de `<li>` la boucle crée-t-elle ?
2. Pourquoi `exhibitionLabel` est-elle dans `logic.js`, et pas dans `app.js` ?
3. Que montrerait la page sans la ligne `list.append(item)` ?

<details>
<summary>Réponses</summary>

1. Cinq : un par exposition du tableau.
2. Elle calcule un texte sans toucher à la page : on peut la tester avec
   `node --test`. `app.js` lit et écrit dans la page.
3. Une liste vide : les `<li>` sont créés mais jamais ajoutés.

</details>

### Étape 2 — Le même code dans une fonction, à trous

Pour afficher une autre liste (partie 2), il faut pouvoir **vider** la liste,
puis la **remplir** avec un autre tableau : c'est la fonction `showList`.

1. Dans `app.js`, complétez `showList(exhibitions)` : écrivez les trois lignes
   marquées `A ECRIRE`, sur le modèle de l'étape 1.
2. Effacez la boucle de l'étape 1, et appelez la fonction à sa place :
   `showList(EXHIBITIONS);` (tout en bas du fichier).

**Vous devez voir** : la même page qu'à l'étape 1.

### Étape 3 — La consigne seule

1. Dans `logic.js`, écrivez `countLabel(count)` : elle renvoie
   `'Aucune exposition'` pour `0`, `'1 exposition'` pour `1`, et
   `'3 expositions'` pour `3` (le nombre, puis « expositions »).
2. Dans `showList`, après la boucle, écrivez ce texte dans le paragraphe
   `#compteur` (la constante `counter`), avec le nombre d'expositions affichées.

**Vous devez voir** : « 5 expositions » au-dessus des boutons.

<details>
<summary>Indice</summary>

Le nombre d'éléments d'un tableau : `exhibitions.length`.

</details>

### Les tests de la partie 1

Lancez `node --test partie-1.test.js`.

**Réussi si** : `node --test partie-1.test.js` affiche `fail 0`, et la page
affiche les cinq expositions et « 5 expositions », sans erreur dans la console.

### Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 10 par le numéro de la semaine en cours) :

```bash
git status
git add s10-exercices/soutien/dom-liste-1
git commit -m "Soutien : afficher une liste, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Les deux boutons ne font encore rien.

1. Dans `logic.js`, écrivez `freeOnly(exhibitions)` : elle renvoie un nouveau
   tableau, les expositions gratuites (`free` vaut `true`).
2. Dans `app.js`, un clic sur « Gratuites seulement » (`#gratuites`)
   affiche seulement les expositions gratuites ; un clic sur « Toutes »
   (`#toutes`) les affiche toutes de nouveau.

<details>
<summary>Indice</summary>

Un écouteur par bouton (`addEventListener('click', …)`). Dans chacun,
un seul appel : `showList`, avec le bon tableau.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0` ; un clic sur
« Gratuites seulement » affiche deux expositions et « 2 expositions » ;
un clic sur « Toutes » en affiche cinq, sans doublon.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : afficher une liste, partie 2"`.

## Aides

1. **Le cours** : semaine 8, [le DOM](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/lundi-matin.html#apport-dom),
   [séparer la logique et l'affichage](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/mardi-matin.html#apport-logique)
   et [les événements](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/lundi-apres-midi.html#apport-evenements).
2. **L'IA** : CS50.ai. Demandez ce que fait chacun des trois gestes,
   pas le code de `showList`.
3. **MDN** : [createElement](https://developer.mozilla.org/fr/docs/Web/API/Document/createElement),
   [textContent](https://developer.mozilla.org/fr/docs/Web/API/Node/textContent),
   [append](https://developer.mozilla.org/fr/docs/Web/API/Element/append).
