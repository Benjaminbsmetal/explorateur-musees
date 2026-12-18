// Palier 1 : entraînement — L'affichage (mardi matin). La ligne import est déjà écrite.
// Un exercice complet : la logique d'abord (logic.js et ses tests), puis les trois fichiers.
// Quand les tests sont au vert :
// 3. index.html : sous le bouton, ajoutez <p id="message" class="compte"></p>.
// 4. style.css : à la fin, écrivez la classe .compte : font-weight: 700; et color: #1f5fbf;
// 5. app.js : ajoutez async devant function show ; dans show, écrivez « Chargement... » dans #message ;
// 6. app.js : remplacez la ligne console.log : attendez countInCity('Rennes') avec await,
//    puis écrivez « 3 musées à Rennes » dans #message, avec le nombre reçu.
// Vérifiez dans le navigateur (Live Preview) : un clic affiche « Chargement... », puis
// « 3 musées à Rennes », en gras et en bleu.
import { countInCity } from './logic.js';

const button = document.querySelector('#charger');
const message = document.querySelector(`#message`);

async function show() {
  message.textContent =`Chargement ...`
  const count = await countInCity(`Rennes`);
  message.textContent = `${count} musees a Rennes`; 
}

button.addEventListener('click', show);