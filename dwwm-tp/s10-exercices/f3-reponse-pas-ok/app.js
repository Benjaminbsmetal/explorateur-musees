// Palier 2 — Quand la réponse n'est pas ok : l'affichage (jeudi matin, semaine 10). La ligne import et showList sont déjà écrites.
// Vous écrivez deux fichiers sur trois : index.html et app.js (avec logic.js) ; style.css est fourni.
// index.html : ajoutez le bouton d'id absent et le paragraphe du message (voir les commentaires du fichier).
// app.js : écrivez une fonction async load(url) :
//   - cachez le message (hidden à true), puis, dans un try, attendez loadResult(url) ;
//   - si le résultat n'est pas ok : showList([]), écrivez « Les musées n'ont pas pu être chargés (404). »
//     (avec le statut du résultat) dans #message, montrez le paragraphe, puis return ;
//   - sinon : showList avec les musées du résultat ;
//   - dans le catch (pas de réseau) : showList([]), écrivez « Les musées n'ont pas pu être chargés : pas de réseau. »
//     dans #message, puis montrez le paragraphe.
// Un clic sur #charger appelle load('../data/musees-bretagne.json') ;
// un clic sur #absent appelle load('../data/fichier-absent.json').
import { loadResult } from './logic.js';

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');

// Already written: shows the museums and the summary.
function showList(museums) {
  list.textContent = '';
  summary.textContent = `${museums.length} musées`;
  for (const museum of museums) {
    const item = document.createElement('li');
    item.textContent = `${museum.Nom_officiel} - ${museum.Ville}`;
    list.append(item);
  }
}

console.log('À écrire : load et les deux écouteurs', typeof loadResult, typeof showList);
