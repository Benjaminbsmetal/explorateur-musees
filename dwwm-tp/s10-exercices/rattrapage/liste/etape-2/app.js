// Pas à pas du lundi matin : l'affichage. Étapes 1 et 2 faites.
import { MUSEUMS } from './musees.js';

// La liste de la page
const list = document.querySelector('#liste');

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
