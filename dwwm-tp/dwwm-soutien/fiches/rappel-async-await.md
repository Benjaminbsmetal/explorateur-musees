# Rappel : attendre une promesse avec async, await, try et catch

## Le problème

Une fonction comme `getMuseum(id)` ne donne pas sa réponse tout de suite :
elle renvoie une **promesse**, qui réussira ou échouera **plus tard**
(un serveur qui répond, un fichier qui se charge).

## Les quatre mots

| Mot | Ce qu'il fait |
|---|---|
| `async` | devant `function` : la fonction a le droit d'attendre ; elle renvoie elle-même une promesse |
| `await` | devant une promesse : on attend sa réponse, puis on reçoit la **valeur** (l'objet, le nombre…) |
| `try` | on essaie le code ; si une promesse attendue **échoue**, on saute dans `catch` |
| `catch (error)` | on reçoit l'erreur ; son texte est dans `error.message` |

## Le modèle à retenir

```js
export async function museumMessage(id) {
  try {
    // await : on attend le musee, pas la promesse
    const museum = await getMuseum(id);
    // La promesse a reussi : on utilise la valeur
    return `${museum.name} : ${museum.rooms} salles`;
  } catch (error) {
    // La promesse a echoue : on renvoie un message
    return `Erreur : ${error.message}`;
  }
}
```

Deux promesses à la suite : deux lignes `await`, l'une sous l'autre, dans le même `try`.
Si l'une des deux échoue, on arrive dans le même `catch`.

## Qui réussit, qui échoue ?

Dans les exercices, la promesse est créée pour vous (`new Promise`, dans `api.js`) :

- `resolve(valeur)` : la promesse **réussit** ; `await` donne `valeur` ;
- `reject(new Error('texte'))` : la promesse **échoue** ; `catch` reçoit l'erreur,
  et `error.message` vaut `'texte'`.

## Les erreurs fréquentes

| Ce que vous voyez | La cause | Quoi faire |
|---|---|---|
| `[object Promise]` dans la page, ou `Promise { <pending> }` dans le terminal | un `await` oublié | ajoutez `await` devant l'appel |
| `await is only valid in async functions` | `await` dans une fonction sans `async` | ajoutez `async` devant `function` |
| `Uncaught (in promise) Error: Musée introuvable` dans la console | une promesse a échoué sans `try` / `catch` autour de son `await` | entourez les lignes `await` d'un `try`, et répondez dans le `catch` |
| `Erreur : undefined` | `error` affiché à la place de `error.message`, ou l'inverse | le texte de l'erreur est dans `error.message` |

## Pour afficher dans la page

La fonction qui affiche doit aussi être `async`, et attendre la réponse :

```js
async function show() {
  message.textContent = 'Chargement...';
  const text = await museumMessage('M01');
  message.textContent = text;
}
```

`textContent` affiche le texte tel quel, sans l'interpréter comme du HTML.
