# Un formulaire : l'événement submit et preventDefault

**Durée** : 30 minutes (partie 1 : 20 min ; partie 2 : 10 min).
**But** : réagir à l'envoi d'un formulaire sans recharger la page,
vérifier les champs, puis afficher un message.

Ordre de travail : la partie 1, ses tests, commit et push ; puis la partie 2,
ses tests, commit et push.

## Préparer

1. Copiez ce dossier dans le dossier de soutien de la semaine en cours,
   par exemple `~/dwwm/dwwm-tp/s10-exercices/soutien/` (remplacez 10 par le numéro
   de la semaine en cours ; voir le `README.md` à la racine du dépôt).
2. Allez dans la copie : `cd ~/dwwm/dwwm-tp/s10-exercices/soutien/dom-formulaire-1`
3. Ouvrez-la dans VS Code : `code .`
   (si la commande est inconnue : ouvrez VS Code,
   puis *Fichier* > *Ouvrir le dossier…*).
4. Ouvrez `index.html` avec Live Preview (clic droit sur le fichier,
   *Show Preview*), puis ouvrez la console du navigateur (touche F12).
5. Lancez les tests de la partie 1 : `node --test partie-1.test.js`

**Vous devez voir** : le formulaire ; un clic sur « Réserver » recharge
la page et vide les champs ; `fail 3` dans le terminal.
C'est normal : rien n'est encore écrit.

## Le rappel : submit, puis preventDefault

Quand on envoie un formulaire (bouton `type="submit"` ou touche Entrée),
le navigateur déclenche l'événement **`submit`** sur le `<form>`, puis
**recharge la page** : c'est son comportement par défaut.
`event.preventDefault()` l'en empêche : la page reste, et notre code
peut afficher un message.

On écoute `submit` sur le **formulaire**, pas `click` sur le bouton :
`submit` arrive aussi avec la touche Entrée.

**L'erreur fréquente** : oublier `event.preventDefault()`. Le message
s'affiche une fraction de seconde, puis la page se recharge et tout
disparaît, sans aucune erreur dans la console.

## Partie 1 — De moins en moins d'aide (20 min)

### Étape 1 — Le code complet, à taper puis à expliquer

1. Dans `logic.js`, remplacez la fonction `thanksMessage` par ce code
   (tapez aussi les commentaires) :

   ```js
   // Le message de remerciement, avec le nom
   export function thanksMessage(name) {
     // On renvoie un texte, sans toucher à la page
     return `Merci ${name}, votre demande est envoyée.`;
   }
   ```

2. Dans `app.js`, sous la ligne `// Step 1 - TODO…`, tapez l'écouteur :

   ```js
   // On écoute l'envoi du formulaire
   form.addEventListener('submit', (event) => {
     // On empêche le rechargement de la page
     event.preventDefault();
     // On écrit le message de remerciement
     message.textContent = thanksMessage(nameField.value);
   });
   ```

**Vous devez voir** : écrivez « Lou », cliquez sur « Réserver » :
« Merci Lou, votre demande est envoyée. » sous le formulaire, et la page
ne se recharge pas.

Puis répondez à voix haute ou sur une feuille :

1. Que contient `nameField.value` ?
2. Que se passe-t-il si vous mettez la ligne `event.preventDefault();`
   en commentaire ? Essayez, puis remettez-la.
3. Le message s'affiche-t-il aussi avec la touche Entrée ?

<details>
<summary>Réponses</summary>

1. Le texte tapé dans le champ « Votre nom », au moment de l'envoi.
2. Le message apparaît à peine, puis la page se recharge et les champs se vident.
3. Oui : Entrée dans un champ envoie le formulaire, donc déclenche `submit`.

</details>

### Étape 2 — Vérifier le nom, à trous

Un nom vide ne doit pas être accepté.

1. Dans `logic.js`, complétez `checkName(name)` : écrivez les lignes marquées
   `A ECRIRE` (et retirez les `//` devant ces lignes). Elle renvoie
   `'Veuillez écrire votre nom.'` si le nom est vide (ou fait seulement
   d'espaces), sinon `''`.
2. Dans l'écouteur de `app.js`, après `event.preventDefault();` :

   ```js
   // On vérifie le nom : '' veut dire aucune erreur
   const nameError = checkName(nameField.value);
   // S'il y a une erreur, on l'affiche ; sinon, le remerciement
   if (nameError !== '') {
     message.textContent = nameError;
   } else {
     // A ECRIRE : la ligne du remerciement (étape 1)
   }
   ```

**Vous devez voir** : champ vide, « Veuillez écrire votre nom. » ;
avec « Lou », le remerciement.

### Étape 3 — La consigne seule

1. Dans `logic.js`, écrivez `checkPlaces(places)` : `places` est le texte du
   champ (`'2'`, `''`, `'9'`). Elle renvoie `''` pour un nombre de 1 à 6,
   sinon `'Veuillez choisir entre 1 et 6 places.'`.
2. Dans `app.js`, affichez aussi cette erreur : le remerciement ne s'affiche
   que si le nom **et** le nombre de places sont bons.

<details>
<summary>Indice</summary>

`Number(places)` transforme le texte du champ en nombre ; `Number('')` vaut `0`.
Dans `app.js`, un `else if` entre le `if` du nom et le `else` du remerciement.

</details>

### Les tests de la partie 1

Lancez `node --test partie-1.test.js`.

**Réussi si** : `node --test partie-1.test.js` affiche `fail 0`, et la page
affiche le bon message dans les trois cas (nom vide, places hors de 1 à 6,
tout bon), sans se recharger.

### Enregistrer et envoyer (2 min)

Depuis `~/dwwm/dwwm-tp` (remplacez 10 par le numéro de la semaine en cours) :

```bash
git status
git add s10-exercices/soutien/dom-formulaire-1
git commit -m "Soutien : formulaire et submit, partie 1"
git push
```

## Partie 2 — À vous (10 min)

Chaque réservation acceptée s'ajoute à la liste « Réservations ».

1. Dans `logic.js`, écrivez `bookingLabel(name, places)` : `'Lou - 2 places'`,
   ou `'Sam - 1 place'` (sans « s » pour une seule place).
2. Dans `app.js`, quand tout est bon : ajoutez un `<li>` avec ce texte dans
   la liste `#reservations` (la constante `bookings`), puis videz les deux
   champs.

<details>
<summary>Indice</summary>

Les trois gestes de la semaine 8 : `document.createElement('li')`,
`textContent`, `append`. Vider un champ : lui donner la valeur `''`.

</details>

**Réussi si** : `node --test partie-2.test.js` affiche `fail 0` ; deux
réservations valides ajoutent deux lignes à la liste, et les champs se
vident après chacune ; une réservation refusée n'ajoute rien.

Puis enregistrez et envoyez, comme pour la partie 1, avec le message
`"Soutien : formulaire et submit, partie 2"`.

## Aides

1. **Le cours** : semaine 8, [les événements](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/lundi-apres-midi.html#apport-evenements)
   et [valider côté client](https://kevinbdx35.github.io/dwwm-2026-2027/semaines/s08-dom-projet-1/jeudi-matin.html#apport-validation).
2. **L'IA** : CS50.ai. Demandez pourquoi la page se recharge, ou ce que
   fait `preventDefault`, pas le code de l'écouteur.
3. **MDN** : [l'événement submit](https://developer.mozilla.org/fr/docs/Web/API/HTMLFormElement/submit_event),
   [preventDefault](https://developer.mozilla.org/fr/docs/Web/API/Event/preventDefault).
