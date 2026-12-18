// Palier 1 — L'affichage (mardi après-midi). La page est fournie : index.html et style.css
// ne changent pas. La ligne import et les deux sélections sont déjà écrites.
// Quand les tests sont au vert, tapez l'écouteur donné dans la page du cours, à la place de la ligne console.log.
// Vérifiez dans le navigateur (Live Preview) : un clic affiche « Chargement... », puis
// « musée de Dinan : 02 96 39 45 20 ».
import { phoneOf } from './logic.js';

const button = document.querySelector('#charger');
const status = document.querySelector('#etat');

// async : la fonction de l'écouteur a le droit d'attendre
button.addEventListener('click', async () => {
  // Le message d'attente, tout de suite
  status.textContent = 'Chargement...';
  // await : on attend le texte du musée M0194
  const text = await phoneOf('M0194');
  // Le texte reçu, dans la page
  status.textContent = text;
});