// Palier 1 : entraînement — L'affichage (mardi après-midi). La page est fournie.
// Le code est presque complet : il manque deux mots, les mêmes que dans logic.js. Complétez les deux trous.
// Vérifiez dans le navigateur (Live Preview) : un clic affiche « Chargement... », puis « Morbihan ».
import { departmentOf } from './logic.js';

const button = document.querySelector('#charger');
const status = document.querySelector('#etat');

// Trou 1 : la fonction de l'écouteur doit avoir le droit d'attendre : un mot devant ().
button.addEventListener('click', async () => {
  // Le message d'attente, tout de suite
  status.textContent = 'Chargement...';
  // Trou 2 : un mot devant departmentOf, pour recevoir le texte et pas la promesse.
  const department = await departmentOf('M0228');
  // Le département, dans la page
  status.textContent = department;
});
