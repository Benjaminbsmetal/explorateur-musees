# Attendre une promesse : async, await, try et catch

**Durée** : 20 minutes.
**But** : attendre une promesse avec `await`, puis renvoyer la réponse
si elle réussit, ou un message d'erreur si elle échoue (`try` / `catch`).

Fiche à garder ouverte : `fiches/rappel-async-await.md` (dans `dwwm-soutien`).

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s11-exercices/soutien/` (remplacez 11 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s11-exercices/soutien/js-async-await-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Lancez les tests : `npx vitest run logic.test.js`

**Vous devez voir** : `Tests  3 failed (3)`. C'est normal : rien n'est encore écrit.
Si `npx` vous demande d'installer des paquets (`Need to install the following packages`),
répondez `n`, puis lancez `npm install` depuis `~/dwwm/dwwm-tp/s11-exercices`, et recommencez.

## Lire le fichier fourni : api.js (3 min)

`api.js` est un faux serveur. Sa fonction `getMuseum(id)` renvoie une **promesse** :

- si le musée existe, la promesse **réussit** (`resolve`) : avec `await`, on reçoit
  l'objet du musée, par exemple `{ id: 'M01', name: 'Musée des Phares', rooms: 4 }` ;
- sinon, elle **échoue** (`reject`) avec une erreur dont le texte est
  `'Musée introuvable'` : avec `await`, cette erreur saute dans le `catch`.

Vous ne modifiez pas `api.js`, et vous n'écrivez pas de `new Promise` : vous **attendez**
la promesse que `getMuseum` vous donne.

## Les étapes : tout s'écrit dans logic.js

### Étape 1 — Le code complet, à taper puis à expliquer

À la place de la ligne `// Etape 1 : …`, tapez ces deux lignes, commentaire compris :

```js
    // await : on attend le musee, pas la promesse
    const museum = await getMuseum(id);
```

Puis répondez à voix haute ou sur une feuille :

1. Que contiendrait `museum` sans le mot `await` ?
2. Pourquoi la fonction `museumMessage` commence-t-elle par `async` ?

<details>
<summary>Réponses</summary>

1. Une promesse (`Promise { <pending> }`), pas l'objet du musée.
2. `await` n'est permis que dans une fonction `async`.

</details>

### Étape 2 — La ligne à trous

Complétez la ligne `// A ECRIRE` (enlevez les `//` du début), puis supprimez
la ligne `return '';` qui la suit. Le message s'écrit avec les propriétés
`name` et `rooms` de `museum`.

Lancez les tests : `npx vitest run logic.test.js`.

**Vous devez voir** : `Tests  1 failed | 2 passed (3)`. Le test qui reste rouge
est celui de `M99` : c'est l'étape 3.

### Étape 3 — La consigne seule

Dans le `catch`, renvoyez `'Erreur : '` suivi du texte de l'erreur, au lieu de `''`.

<details>
<summary>Indice</summary>

L'erreur reçue par `catch (error)` est un objet. Son texte est dans sa
propriété `message`. Un gabarit (`` `Erreur : ${...}` ``) fait le reste.

</details>

## Vérifier

1. `npx vitest run logic.test.js`
2. `node essai.js`

**Vous devez voir** : `Tests  3 passed (3)`, puis dans le terminal :

```text
Musée des Phares : 4 salles
Erreur : Musée introuvable
```

**Réussi si** : les trois tests sont au vert, et vous savez répondre aux deux
questions de l'étape 1.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 11 par le numéro de la semaine en cours) :

```bash
git status
git add s11-exercices/soutien/js-async-await-1
git commit -m "Soutien : attendre une promesse avec await"
git push
```

## Aides

1. **Le cours** : semaine 10, mardi matin,
   [async et await](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s10-qualite-seo-rgpd/mardi-matin.html#apport-async)
   et [try / catch](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s10-qualite-seo-rgpd/mardi-matin.html#apport-try-catch).
2. **L'IA** : CS50.ai. Demandez ce que contient une variable quand on oublie
   `await`, pas le code de la fonction.
3. **MDN** : [async function](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function),
   [try...catch](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/try...catch).
