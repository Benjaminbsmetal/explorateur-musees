# Deux promesses à la suite : le musée, puis le prix

**Durée** : 25 minutes.
**But** : attendre deux promesses l'une après l'autre avec `await`, et
renvoyer un message d'erreur si l'une des deux échoue.

Faites d'abord `js-async-await-1`. Fiche : `fiches/rappel-async-await.md`.

## Préparer

1. Copiez ce dossier dans `~/dwwm/dwwm-tp/s11-exercices/soutien/`
   (remplacez 11 par le numéro de la semaine en cours).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-async-await-2`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests : `npx vitest run logic.test.js`

**Vous devez voir** : `Tests  5 failed (5)`. C'est normal.

## Ce qui change par rapport à l'exercice 1

`api.js` a maintenant deux fonctions, et chacune renvoie une promesse :

| Fonction | Si elle réussit, `await` donne… | Si elle échoue, le texte de l'erreur |
|---|---|---|
| `getMuseum(id)` | l'objet du musée `{ id, name, rooms }` | `'Musée introuvable'` |
| `getPrice(id)` | le prix d'un billet, un nombre (`6` pour `M01`) | `'Prix introuvable'` |

Le musée `M03` existe, mais n'a pas de prix : `getMuseum('M03')` réussit,
puis `getPrice('M03')` échoue. Un seul `try` / `catch` suffit pour les deux.

## La consigne

Dans `logic.js`, écrivez la fonction `visitMessage(id, visitors)`. Dans l'ordre :

1. Si `visitors` est plus petit que `1` : renvoyez
   `'Erreur : nombre de billets invalide'`, sans rien attendre.
2. Dans un `try` : attendez le musée, puis attendez le prix d'un billet.
3. Renvoyez `'<nom> : <visitors> billets, <total> euros'`, où le total est le prix
   d'un billet fois `visitors` (`'Musée des Phares : 3 billets, 18 euros'`).
4. Dans le `catch` : renvoyez `'Erreur : '` suivi du texte de l'erreur.

Pour chaque ligne que vous tapez, écrivez au-dessus un commentaire qui dit ce qu'elle fait.

<details>
<summary>Indice 1 — l'idée</summary>

C'est la fonction de l'exercice 1, avec une deuxième ligne `await`
juste sous la première, et un `if` tout au début.

</details>

<details>
<summary>Indice 2 — le squelette</summary>

```js
export async function visitMessage(id, visitors) {
  // si visitors < 1 : renvoyer le message du nombre invalide
  // try {
  //   attendre le musee (getMuseum)
  //   attendre le prix (getPrice)
  //   renvoyer le message avec name, visitors et le total
  // } catch (error) {
  //   renvoyer 'Erreur : ' suivi de error.message
  // }
}
```

</details>

## Vérifier

1. `npx vitest run logic.test.js`
2. `node essai.js`

**Vous devez voir** : `Tests  5 passed (5)`, puis dans le terminal :

```text
Musée des Phares : 3 billets, 18 euros
Erreur : Prix introuvable
Erreur : nombre de billets invalide
```

**Réussi si** : les cinq tests sont au vert.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` :

```bash
git status
git add s11-exercices/soutien/js-async-await-2
git commit -m "Soutien : deux promesses a la suite"
git push
```

## Aides

1. **Le cours** : semaine 10, mardi matin,
   [try / catch](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s10-qualite-seo-rgpd/mardi-matin.html#apport-try-catch) ;
   la fiche `fiches/rappel-async-await.md`.
2. **L'IA** : CS50.ai. Demandez pourquoi une erreur de la deuxième promesse
   arrive dans le même `catch`, pas le code de la fonction.
3. **MDN** : [await](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/await).
