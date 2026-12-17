// Palier 1 : entraînement — Le dernier musée consulté (jeudi matin). La consigne seule : lisez CONSIGNE.md.
// L'affichage est déjà écrit. Vous créez logic.js, puis vous écrivez les lignes qui gardent le dernier musée.
import { MUSEUMS } from '../data/musees-bretagne.js';
// Step 4 of CONSIGNE.md: import lastVisit and readLast from ./logic.js on the next line.
import { lastVisit, readLast  } from './logic.js';

// One key per page: every page opened with Live Preview shares the same localStorage.
const KEY = 'j1c-dernier';

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const clearButton = document.querySelector('#vider');
const museums = MUSEUMS.filter((museum) => museum.Departement === "Côtes-d'Armor");

// The last museum clicked, or null.
let last = readLast(localStorage.getItem(KEY));

// A click on a museum calls this function.
function choose(museum) {
  // Write your code here (CONSIGNE.md, step 4).
  last = lastVisit(museum);
  localStorage.setItem(KEY, JSON.stringify(last));
  showLast();
}

// Already written: the last museum, or a sentence if there is none.
function showLast() {
  if (last === null) {
    summary.textContent = 'Aucun musée consulté.';
  } else {
    summary.textContent = `Dernier musée consulté : ${last.name} (${last.id})`;
  }
}

// Already written: one button per museum. A click calls choose(museum).
for (const museum of museums) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${museum.Nom_officiel} - ${museum.Ville}`;
  button.addEventListener('click', () => choose(museum));
  item.append(button);
  list.append(item);
}

// Already written: the button "Tout retirer".
clearButton.addEventListener('click', () => {
  localStorage.removeItem(KEY);
  last = null;
  showLast();
});

showLast();
