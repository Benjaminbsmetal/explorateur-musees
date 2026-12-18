// Pas à pas — Les musées, depuis un fichier, puis depuis l'API (jeudi matin, semaine 10).
// La ligne import et la fonction showList sont déjà écrites : ne les modifiez pas.
// Ouvrez la page avec Live Preview, jamais par un double-clic.
import { buildMuseumsUrl } from './api.js';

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

// Before the data arrives: an empty list.
showList([]);
// The address of the real API, used at step 5.
console.log('Adresse de l\'API :', buildMuseumsUrl());

// Étapes 1 à 5 : écrivez votre code sous cette ligne.
// ETAPE 1 - Demander le fichier
// async : cette fonction peut attendre (await)
async function start(){
  //le paragraphe du message, cache au depart
  const message = document.querySelector(`#message`);

  //try : si la requete echoue, on saute au catch
   try{

  // fetch demande le fichier : await attend la reponse
  const response = await fetch(buildMuseumsUrl());

 
  // status : le code de status , ok : true de 200 a 299
  console.log(response.status, response.ok);

  //Pas ok (404, 500,....) : un message, puis on s'arrete
  if(!response.ok){
    //le message pour le visiteur, avec le statut
    message.textContent= `Erreur ${response.status} au chargement`;
    //hidden a false : le paragraphe devient visible
    message.hidden = false;
    //return : la fonction s'arrete ici
    return;
  } 

  // ETAPE 2 : lire les donnees
  // json() transforme la reponse en objets Javascript
  const result = await response.json();
  //data : le tableau des musees, dans la reponse
  showList(result.data);

  }catch (error){
    // pas de reponse du tout : pas de reseau, serveur absent
    message.textContent = `Chargement impossible : pas de reseau`;
    // hidden a false : le paragraphe devient visible
    message.hidden = false;
    }
}

//On lance la fonction
start()