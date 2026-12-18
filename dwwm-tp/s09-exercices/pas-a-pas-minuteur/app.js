// Pas à pas — Chargement..., puis la liste : l'affichage (lundi après-midi).
// Les deux lignes import sont déjà écrites : elles apportent les données et la fonction
// de logic.js (les modules sont expliqués en semaine 10). Ouvrez la page avec Live Preview.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { museumLabel } from './logic.js';

console.log('Données chargées :', MUSEUMS.length, 'musées', museumLabel);

// ETAPE 1 - LE MESSAGE D'ATTENTE
// le bouton de la page
const button = document.querySelector('#action');
// le paragraphe du message
const message = document.querySelector("#message");
const list = document.querySelector("#liste");
// au clic : le visiteur sait que sa demande est partie
button.addEventListener('click', ()=>{
    // Tout de suite : le message d'attente...
    message.textContent = "Chargement...";
// ETAPE 2 : DEUX SECONDES PLUS TARD
// setTimeout : cette focntionn s'executera dans deux secondes

setTimeout(()=>{
    // 2 secondes plus tard : le resume remplace l'attente
    message.textContent = `${MUSEUMS.length} musees`;
// ETAPE 3 : ajout de la liste qui arrive avec le resume
    // for...of: un <li> par musee, comme en semaine 8
    for(const museum of MUSEUMS){
        // un nouvel <li>
        const item = document.createElement('li');
        // son texte vient de la logique : museumLabel
        item.textContent = museumLabel(museum);
        // ajoute a la fin de la liste
        list.append(item);
    } 
}, 2000);

setTimeout(()=>{
    message.textContent = "Encore un instant..."}, 1000);
// ETAPE 4 - UNE LIGNE ECIRTE APRES QUI S'EXECUTE AVANT
// ici apres setTimeout : executee AVANT son callback
list.textContent='';
});


// ETAPE 5 - DANS L'ECOUTEUR AJOUTER UN DEUXIEME setTimeout, AVEC LE COMMENTAIRE: AU BOUT D'UNE SECONDE (1000), LE MESSAGE DEVIENT "ENCORE UN INSTANT..."
// REUSSI SI, UN CLIC AFFICHE :
// 'CHARGEMENT...' PUIS 'ENCORE UN INSTANT...'
// PUIS LES 34 MUSEES APPARAISENT