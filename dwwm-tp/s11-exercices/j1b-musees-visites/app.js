// Palier 1 : entraînement — Les musées visités : l'affichage (jeudi matin). Le même code, à trous.
// D'abord la logique (logic.js, trous 1 et 2, et ses tests). Quand les tests sont au vert :
// Trou 3 : index.html, sous le résumé, le paragraphe
//    <p id="conseil" class="conseil">Cliquez sur un musée que vous avez déjà visité.</p>
// Trou 4 : style.css, la classe .conseil : color: #525860; et font-size: 0.9rem;
// Trou 5 : app.js, ligne A et lignes B ci-dessous. Puis supprimez la ligne console.log.
// Vérifiez dans le navigateur (Live Preview) : un clic sur deux musées, « 2 musée(s) visité(s) sur 10 » ;
// rechargez la page : le résumé et les deux coches sont toujours là.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { addVisit, readVisits } from './logic.js';
console.log('À compléter :', addVisit, readVisits);

// One key per page: every page opened with Live Preview shares the same localStorage.
const KEY = 'j1b-visites';

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const clearButton = document.querySelector('#vider');
const museums = MUSEUMS.filter((museum) => museum.Departement === 'Morbihan');

// Trou 5, ligne A : remplacez [] par readVisits(localStorage.getItem(KEY)).
let visits = [];

// A click on a museum calls this function.
function choose(id) {
  // Ajoute la visite : un nouveau tableau
  visits = addVisit(visits, id);
  // Trou 5, ligne B : enregistrez visits sous KEY (setItem et JSON.stringify).
  showPage();
}

// Already written: the summary, then one button per museum; a visited museum gets a check mark.
function showPage() {
  summary.textContent = `${visits.length} musée(s) visité(s) sur ${museums.length}`;
  list.textContent = '';
  for (const museum of museums) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const mark = visits.includes(museum.Identifiant) ? '✓ ' : '';
    button.textContent = `${mark}${museum.Nom_officiel} - ${museum.Ville}`;
    button.addEventListener('click', () => choose(museum.Identifiant));
    item.append(button);
    list.append(item);
  }
}

// Already written: the button "Tout retirer".
clearButton.addEventListener('click', () => {
  localStorage.removeItem(KEY);
  visits = [];
  showPage();
});

showPage();
