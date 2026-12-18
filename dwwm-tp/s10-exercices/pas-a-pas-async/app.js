// Pas à pas — La même page, sans then (mardi matin). Les lignes import sont déjà écrites.
// Cette page marche : elle est écrite avec then, comme hier.
// Avec le groupe, vous la réécrivez avec async et await, une étape à la fois.
import { loadMuseumOrFail } from '../data/museum-db.js';
import { cityOf } from './logic.js';

const button = document.querySelector('#charger');
const message = document.querySelector('#message');
const list = document.querySelector('#liste');

// Déjà écrite : ajoute une ligne à la liste.
function addLine(text) {
  const item = document.createElement('li');
  item.textContent = text;
  list.append(item);
}

// Étape 1 : à réécrire avec async et await.
// async : cette fonction a le droit d'attendre
async function showMuseum() {
  // affiche tout de suite avant la reponse
  message.textContent = 'Chargement...';

  // try : une erreur levee ici saute au catch
  try{
  // await : la fonction attend ici le musee
  const museum = await loadMuseumOrFail(`M9999`);
  // la suite s'execute quqnd le nusee est arrive
  message.textContent = `${museum.Nom_officiel} - ${museum.Ville}`;
  } catch (error){
    // L'erreur attrapee : son message, dans la page
    message.textContent = error.message;
  }
  // ancienne methode : loadMuseum('M0194').then((museum) => {}
}

// Étape 3 : à réécrire avec async et await, puis à compléter.
// async : cette fonction a le droit d'attendre
async function showCities() {
  // on vide la liste avant de la remplir
  list.textContent = '';
  // Premiere attente : la ville du musee M0199
  const first = await cityOf('M0199');
  // Une ligne de plus dans liste
  addLine(`Le musee M0199 est a ${first}`);
  // Deuxieme attente : elle commence apres la premiere
  const second = await cityOf('M0207');
  // une deuxieme ligne, un instant plus tard
  addLine(`Le musee M0207 est a ${second}`);
  // ajout d'une troisieme attente pour le musee M0213
  const third = await cityOf('M0213');
  // une deuxieme ligne, un instant plus tard
  addLine(`Le musee M0213 est a ${third}`);
}

button.addEventListener('click', showMuseum);
button.addEventListener('click', showCities);