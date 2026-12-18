// Palier 2 — Corriger : trois oublis, la logique (mardi après-midi)
// Ce code a été écrit trop vite : les tests sont rouges, et la page ne répond pas.
// Trouvez et corrigez les trois erreurs : deux dans ce fichier, une dans app.js.
// Ne réécrivez pas tout : chaque erreur se corrige en ajoutant un seul mot.
// - labelOf(id) attend le musée et renvoie « nom (ville) », par exemple 'musée de Dinan (Dinan)' ;
// - countIn(city) attend les musées de la ville et renvoie leur nombre, par exemple 3 pour 'Rennes'.
// Lancez les tests (depuis s10-exercices) : npx vitest run c2-corriger-await.test.js
import { loadMuseum, loadMuseumsOfCity } from '../data/museum-db.js';

export async function labelOf(id) {
  const museum = await loadMuseum(id);
  return `${museum.Nom_officiel} (${museum.Ville})`;
}

export async function countIn(city) {
  const museums = await loadMuseumsOfCity(city);
 return museums.length;
}
