// Pas à pas du lundi matin : l'affichage. Étapes 1 à 3 faites.
import { MUSEUMS } from './musees.js';
// La fonction de la logique, écrite à l'étape 2
import { filterByCity } from './logic.js';

// La liste de la page
const list = document.querySelector('#liste');
// Le champ de recherche
const search = document.querySelector('#recherche');

// showList : affiche un li par musée
function showList(museums) {
  // On vide la liste avant de la remplir
  list.textContent = '';
  // Pour chaque musée du tableau
  for (const museum of museums) {
    // createElement : un nouvel élément li
    const item = document.createElement('li');
    // Son texte : le nom, puis la ville
    item.textContent = `${museum.name} - ${museum.city}`;
    // append : on l'ajoute dans la liste
    list.append(item);
  }
}

// Au chargement : tous les musées
showList(MUSEUMS);

// input : à chaque caractère tapé dans le champ
search.addEventListener('input', () => {
  // On garde les musées de la ville tapée
  const found = filterByCity(MUSEUMS, search.value);
  // On affiche seulement ceux-là
  showList(found);
});
