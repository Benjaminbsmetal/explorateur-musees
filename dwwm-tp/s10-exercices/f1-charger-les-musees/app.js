// Palier 1 — Charger les musées : l'affichage (jeudi matin, semaine 10).
// La ligne import et showList sont déjà écrites. Quand les tests sont au vert, tapez sous cette
// en-tête la fonction start donnée dans la page du cours, avec ses commentaires, puis lancez-la.
// Vérifiez dans le navigateur (Live Preview) : « 34 musées », puis 34 lignes, la première « musée de Dinan - Dinan ».
import { loadMuseums } from './logic.js';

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

// async : cette fonction peut attendre (await)
async function start() {
  // Le paragraphe du message, caché au départ
  const message = document.querySelector('#message');
  // On attend les musées : un tableau, ou null
  const museums = await loadMuseums('../data/musees-bretagne.json');
  // null : la réponse n'était pas ok, on le dit
  if (museums === null) {
    // Le message pour le visiteur
    message.textContent = "Les musées n'ont pas pu être chargés.";
    // hidden à false : le paragraphe devient visible
    message.hidden = false;
    // return : on s'arrête ici
    return;
  }
  // La liste, avec les musées reçus
  showList(museums);
}
// On lance la fonction
start();