# La fiche d'un musée : attendre, puis afficher dans la page

**Durée** : 30 minutes.
**But** : écrire seul une fonction `async` avec `try` / `catch`, puis afficher
sa réponse dans une page, avec `textContent`.

Faites d'abord `js-async-await-1` et `js-async-await-2`.
Cet exercice ne donne que la consigne : c'est l'objectif à atteindre, pas une obligation.

## Préparer

1. Copiez ce dossier dans `~/dwwm/dwwm-tp/s11-exercices/soutien/`
   (remplacez 11 par le numéro de la semaine en cours).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-async-await-3`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests : `npx vitest run logic.test.js`

**Vous devez voir** : `Tests  4 failed (4)`. C'est normal.

`api.js` est le même que dans l'exercice 1 : `getMuseum(id)` promet le musée,
ou échoue avec l'erreur `'Musée introuvable'`.
`index.html` et `style.css` sont fournis : vous n'y touchez pas.

## Partie 1 — La logique, dans logic.js (20 min)

Écrivez `museumCard(id)`. Elle renvoie toujours un objet `{ title, text }` :

| Cas | Ce que renvoie `museumCard` |
|---|---|
| `id` vaut `''` (rien n'a été écrit) | `{ title: 'Erreur', text: 'Veuillez ecrire un identifiant' }`, sans rien attendre |
| le musée existe (`'M02'`) | `{ title: 'Musée de la Laine', text: '3 salles' }` |
| le musée n'existe pas (`'M99'`) | `{ title: 'Erreur', text: 'Musée introuvable' }` |

**Réussi si** : `npx vitest run logic.test.js` affiche `Tests  4 passed (4)`.

## Partie 2 — L'affichage, dans app.js (10 min)

Écrivez le corps de la fonction `show` :

1. Affichez tout de suite `Chargement...` dans `title`, et videz `text`.
2. Attendez la fiche du musée dont l'identifiant est écrit dans le champ (`input.value`).
3. Affichez son `title` dans `title`, et son `text` dans `text`, avec `textContent`.

Ouvrez `index.html` avec Live Preview, puis essayez `M01`, `M99`, et un champ vide.

**Vous devez voir** : `Chargement...` pendant un court instant, puis
`Musée des Phares` et `4 salles` ; pour `M99`, `Erreur` et `Musée introuvable`.

**Réussi si** : les quatre tests sont au vert, les trois cas s'affichent
dans la page, et la console du navigateur ne montre aucune erreur.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` :

```bash
git status
git add s11-exercices/soutien/js-async-await-3
git commit -m "Soutien : la fiche d'un musee dans la page"
git push
```

## Aides

1. **Le cours** : semaine 10, mardi matin,
   [async et await](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s10-qualite-seo-rgpd/mardi-matin.html#apport-async) ;
   la fiche `fiches/rappel-async-await.md`.
2. **L'IA** : CS50.ai. Demandez pourquoi la page affiche `[object Promise]`
   si vous l'obtenez, pas le code.
3. **MDN** : [textContent](https://developer.mozilla.org/fr/docs/Web/API/Node/textContent).
