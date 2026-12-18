// Palier 1 : entraînement — Remettre dans l'ordre.
// Toutes les lignes sont là, avec leur commentaire, mais dans le désordre.
// Remettez chaque ligne (avec son commentaire au-dessus) à sa place, pour que :
// au chargement, les 8 musées s'affichent ; en tapant « quim », il n'en reste que 2.
// Les quatre premières lignes sont déjà à leur place.
import { MUSEUMS } from './musees.js';
import { filterByCity } from './logic.js';

const list = document.querySelector('#liste');
const search = document.querySelector('#recherche');

// showList : affiche un li par musée
function showList(museums) {
  // On vide la liste avant de la remplir
  list.textContent = '';

  // Pour chaque musée du tableau
  for (const museum of museums) {
    // createElement : un nouveau li
    const item = document.createElement('li');

    // Son texte : le nom, puis la ville
    item.textContent = `${museum.name} - ${museum.city}`;

    // append : on ajoute le li dans la liste
    list.append(item);
  }
}

// Au chargement : tous les musées
showList(MUSEUMS);

// input : à chaque caractère tapé
search.addEventListener('input', () => {
  showList(filterByCity(MUSEUMS, search.value));
});
