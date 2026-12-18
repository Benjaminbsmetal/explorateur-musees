// Palier 1 : entraînement — Chercher un domaine : l'affichage.
// Écrivez showList(museums) (un li « nom - domaine » par musée, puis le résumé « Musées trouvés : N » ou « Aucun musée »), affichez tous les musées au chargement,
// puis, à chaque caractère tapé dans #recherche, seulement ceux de filterByDomain.
import { MUSEUMS } from './musees.js';
import {filterByDomain}  from './logic.js'

//Les elements de la page
const list = document.querySelector(`#liste`);
const search = document.querySelector(`#recherche`);
const summary = document.querySelector(`#resume`);

// showList 
function showList(museums){
    list.textContent =``;
    for(const museum of museums){
        const item = document.createElement(`li`);
        item.textContent= `${museum.name} - ${museum.domain}`;
        list.append(item);
    }
    summary.textContent= museums.length === 0 ? `Aucun musee` : `Musees trouves : ${museums.length}`;
}

// au chargement puis a chaque caractere tape
showList(MUSEUMS);
search.addEventListener(`input`, ()=>{
    showList(filterByDomain(MUSEUMS, search.value));
})