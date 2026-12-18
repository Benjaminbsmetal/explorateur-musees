// Palier 1 : entraînement — Les musées d'un département : la logique (mardi après-midi)
// Consigne seule : écrivez la fonction sans modèle.
// departmentCount(department) attend les 34 musées (loadMuseums, déjà importée),
// garde ceux du département (filter, semaine 7, sur museum.Departement),
// puis renvoie le texte « département : nombre musées », par exemple 'Morbihan : 10 musées'.
// Lancez les tests (depuis s10-exercices) : npx vitest run c1c-musees-d-un-departement.test.js
import { loadMuseums } from '../data/museum-db.js';

export async function departmentCount(department) {
  // TODO: replace the two lines below with your code.
  const museums = await loadMuseums();
  const museumsOfDepartment = museums.filter((museum) => museum.Departement === department);
  
  return `${department} : ${museumsOfDepartment.length} musées`;
}
