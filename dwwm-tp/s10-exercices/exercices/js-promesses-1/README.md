# Les promesses : s'entraîner avec le dossier consolidation

**Durée** : 45 minutes.
**But** : reprendre les promesses (`then`) avec d'autres exemples.
Cet exercice n'a pas de fichiers : les exercices sont déjà dans votre
dossier de la semaine 9, dans le dossier `consolidation`
(archive de la semaine 9, extraite le premier jour de la semaine).

## Préparer

1. Allez dans le dossier de la semaine 9 : `cd ~/dwwm/dwwm-tp/semaine-09`
2. Vérifiez qu'il contient le dossier `consolidation` : `ls consolidation`

**Vous devez voir** : `c1-telephone-d-un-musee`, `c1b-departement-d-un-musee`,
`c1c-musees-d-un-departement`, `c2-corriger-les-then`, `c3-noms-d-un-departement`
(et des dossiers qui commencent par `cf`, pour plus tard).

## Dans cet ordre

Chaque exercice a sa consigne en commentaire en haut de `logic.js`, puis d'`app.js`.
Toujours : d'abord `logic.js` et ses tests, lancés **depuis `semaine-09`**,
puis `app.js`, avec Live Preview.

1. `c1-telephone-d-un-musee` : `node --test c1-telephone-d-un-musee.test.js`
2. `c1b-departement-d-un-musee` : `node --test c1b-departement-d-un-musee.test.js`
3. `c1c-musees-d-un-departement` : `node --test c1c-musees-d-un-departement.test.js`
4. `c2-corriger-les-then` : trois erreurs à corriger, deux dans `logic.js`, une dans `app.js` ;
   `node --test c2-corriger-les-then.test.js`
5. `c3-noms-d-un-departement` : vous écrivez `logic.js` et `app.js` ;
   `node --test c3-noms-d-un-departement.test.js`

**Réussi si** : pour chacun, le test affiche `fail 0`, et la page affiche
ce que dit sa consigne, sans erreur rouge dans la console.

## Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` : `git status`, `git add semaine-09/consolidation`,
`git commit -m "Ajoute les exercices sur les promesses"`, `git push`.

## Aides

1. **Le cours** : semaine 9, [les promesses et then](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s09-asynchrone-api/mardi-matin.html#apport-promesse).
2. **L'IA** : CS50.ai. Demandez ce que reçoit la fonction donnée à `then`,
   ou ce que veut dire `[object Promise]`, pas le code.
3. **MDN** : [Promise : méthode then()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/then).
