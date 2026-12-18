// Palier 1 — Attendre un musée : la logique (mardi matin). La ligne import est déjà écrite.
// museumCity(id) attend le musée demandé, puis renvoie sa ville. Exemple : 'M0194' donne 'Dinan'.
// Le code complet est dans la page du cours : tapez-le, avec ses commentaires, à la place de la fonction.
// Lancez les tests : npx vitest run a1-attendre-un-musee.test.js
import { loadMuseum } from '../data/museum-db.js';

// async : la fonction a le droit d'attendre
export async function museumCity(id) {
  // await : on attend le musée demandé
  const museum = await loadMuseum(id);
  // La promesse de museumCity donne la ville
  return museum.Ville;
}
