// Palier 1 : entraînement — Les villes des musées : l'affichage (jeudi matin, semaine 10).
// Tout est écrit, sauf le trou 5. Vérifiez dans le navigateur (Live Preview) : « 34 villes » en gras et en bleu,
// puis 34 lignes, la première « Dinan ». Pour voir le message : changez l'adresse en '../data/absent.json'.
import { loadCities } from './logic.js';

const summary = document.querySelector('#resume');
const message = document.querySelector('#message');
const list = document.querySelector('#liste');

// async : cette fonction peut attendre (await)
async function start() {
  // Le message, caché au départ
  message.hidden = true;
  // On attend les villes : un tableau, ou null
  const cities = await loadCities('../data/musees-bretagne.json');
  // Trou 5 : si cities vaut null, écrivez « Les villes n'ont pas pu être chargées. » dans message,
  // montrez le paragraphe (hidden à false), puis arrêtez la fonction (return).
  if (cities === null){
  message.textContent = `Les villes n'ont pas pu être chargées.`
  message.hidden = false;
return;
  }
  

  // Le résumé : le nombre de villes
  summary.textContent = `${cities.length} villes`;
  // Un <li> par ville
  for (const city of cities) {
    const item = document.createElement('li');
    item.textContent = city;
    list.append(item);
  }
}
// On lance la fonction
start();
