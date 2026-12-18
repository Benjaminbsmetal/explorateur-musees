// Palier 1 : entraînement — Le département d'un musée : la logique (mardi après-midi)
// departmentOf(id) attend le musée demandé, puis renvoie son département,
// par exemple 'Morbihan' pour 'M0228' (musée des beaux-arts de Vannes).
// Le code est presque complet : il manque les deux mots de la notion. Complétez les deux trous.
// Lancez les tests (depuis s10-exercices) : npx vitest run c1b-departement-d-un-musee.test.js
import { loadMuseum } from '../data/museum-db.js';

// Trou 1 : écrivez le mot qui donne à cette fonction le droit d'attendre, devant function.
export async function departmentOf(id) {
  // Trou 2 : écrivez le mot qui attend la promesse, devant loadMuseum.
  const museum = await loadMuseum(id);
  // Le département du musée
  return museum.Departement;
}
