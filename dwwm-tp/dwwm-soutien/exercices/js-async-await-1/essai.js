// Fichier d'essai : affiche les messages dans le terminal.
// Lancez-le avec : node essai.js
import { museumMessage } from './logic.js';

async function main() {
  console.log(await museumMessage('M01'));
  console.log(await museumMessage('M99'));
}

main();
