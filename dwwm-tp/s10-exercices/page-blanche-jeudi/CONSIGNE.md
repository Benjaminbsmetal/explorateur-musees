# Page blanche — Un formulaire qui répond

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.
`index.html` et `style.css` sont déjà écrits : vous écrivez seulement `app.js`.

1. Ouvrez `app.js` : il ne contient que deux lignes de commentaire. Écrivez votre code dessous.
2. Quand le formulaire `#form` est envoyé :
   - la page ne se recharge pas ;
   - si le champ `#city` est vide (ou ne contient que des espaces), le paragraphe `#message` affiche
     `Veuillez écrire une ville.` ;
   - sinon, il affiche `Recherche : ` suivi de la ville tapée, sans les espaces autour.
3. Ouvrez la page avec Live Preview et essayez les deux cas.
4. Depuis le dossier `s10-exercices`, lancez : `npx vitest run page-blanche-jeudi.test.js`.

Réussi si : les deux cas marchent dans la page et `Tests  4 passed`.
