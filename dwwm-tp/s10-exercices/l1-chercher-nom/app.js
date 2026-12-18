// Palier 1 — Chercher par nom : l'affichage.
import { MUSEUMS } from './musees.js';
import { filterByName } from './logic.js';

// Les éléments de la page
const list = document.querySelector('#liste');
const search = document.querySelector('#recherche');
const summary = document.querySelector('#resume');

// showList : affiche un li par musée, puis le résumé
function showList(museums) {
  // On vide la liste avant de la remplir
  list.textContent = '';
  // Pour chaque musée
  for (const museum of museums) {
    // A ECRIRE (3 lignes) : créez un li, écrivez « nom - ville » dedans, ajoutez-le à la liste
    const item = document.createElement('li');
    item.textContent = `${museum.name} - ${museum.city}`;
    list.appendChild(item);
  }
  // Le résumé
  summary.textContent = museums.length === 0 ? 'Aucun musée' : `Musées trouvés : ${museums.length}`;
}

// Au chargement : tous les musées
showList(MUSEUMS);

// A ECRIRE : à chaque caractère tapé dans le champ (événement input),
// affichez les musées dont le nom contient le texte du champ
search.addEventListener('input', () => {
  showList(filterByName(MUSEUMS, search.value));
});
