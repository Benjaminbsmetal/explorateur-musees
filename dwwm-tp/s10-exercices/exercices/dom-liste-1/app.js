// The display: it reads the page and writes in it, with the help of logic.js.
import { EXHIBITIONS } from './data.js';
import { exhibitionLabel, countLabel, freeOnly } from './logic.js';

// The list and the counter of the page
const list = document.querySelector('#liste');
const counter = document.querySelector('#compteur');

// Step 1 - TODO: type the loop of step 1 here (README.md, "Etape 1").

// Step 2 - showList(exhibitions): empties the list, then shows each exhibition.
function showList(exhibitions) {
  // On vide la liste avant de la remplir
  // A ECRIRE : list.textContent = ...

  // Un tour par exposition du tableau
  for (const exhibition of exhibitions) {
    // On cree un element li
    // A ECRIRE : const item = ...

    // Son texte : le titre et la salle, calcule par la logique
    item.textContent = exhibitionLabel(exhibition);
    // On ajoute le li a la fin de la liste
    // A ECRIRE : list. ...
  }
  // Step 3 - TODO: write the counter in #compteur, with countLabel.
}

// Part 2 - TODO: the two buttons #toutes and #gratuites.
