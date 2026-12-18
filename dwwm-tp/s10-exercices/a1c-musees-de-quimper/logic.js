// Palier 1 : entraînement — Les musées de Quimper : la logique (mardi matin)
// namesInCity(city) attend les musées de la ville, puis renvoie le tableau de leurs noms.
// Exemple : 'Quimper' donne ['musée des beaux-arts', 'musée départemental breton'].
// Consigne seule : écrivez la fonction sans modèle. Les champs utiles : Nom_officiel ; map (semaine 7).
// Lancez les tests : npx vitest run a1c-musees-de-quimper.test.js
import { loadMuseumsOfCity } from '../data/museum-db.js';

export async function namesInCity(city) {
  // TODO: replace the two lines below with your code.
  const museums = await loadMuseumsOfCity(city);
  return museums.map((museum)=> museum.Nom_officiel);
}