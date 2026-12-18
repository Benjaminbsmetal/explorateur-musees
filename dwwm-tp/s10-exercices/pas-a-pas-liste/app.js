// Pas à pas du lundi matin : l'affichage.
// Étape 1 : la liste ; étape 3 : l'événement input ; étape 4 : le résumé.
import { MUSEUMS } from './musees.js';

// ETAPE 3 : ECOUTER LE CHAMP
// la foction de la logique écrite à l'étape 2
import { filterByCity } from './logic.js';

// ETAPE 1: AFFICHER LES MUSEES
// La liste de la page
const list = document.querySelector('#liste');

// Le champ de recherche
const search = document.querySelector('#recherche');

// ETAPE 4 
// Le résumé au-dessus de la liste
const summary document.querySelector('#resume');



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

//   EETAPE 4
  // Le résumé : le nombre de musées, ou aucun
  if (museums.length === 0) {
    summary.textContent = 'Aucun musée';
  } else {
    summary.textContent = `Musées trouvés : ${museums.length}`;
  }
}

// Au chargement : tous les musées
showList(MUSEUMS);

// ETAPE 3 
// input : à chaque caractère tapé dans le champ
search.addEventListener('input', () => {
  // On garde les musées de la ville tapée
  const found = filterByCity(MUSEUMS, search.value);
  // On affiche seulement ceux-là
  showList(found);
});