// Fichier d'essai : affiche les messages dans le terminal.
// Lancez-le avec : node essai.js
import { visitMessage } from './logic.js';

async function main() {
  console.log(await visitMessage('M01', 3));
  console.log(await visitMessage('M03', 2));
  console.log(await visitMessage('M01', 0));
}

main();
