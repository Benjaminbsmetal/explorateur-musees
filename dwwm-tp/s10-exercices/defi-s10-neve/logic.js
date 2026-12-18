// Défi de la semaine 10 : la logique des essais. Consigne complète : la page du vendredi 11/12 après-midi.
// Un essai est un objet comme ceux de essais.js : { id, title, place, start, end, image }.
// Les dates sont écrites "2027-01-10" (année-mois-jour) : deux dates se comparent comme deux textes.
//
// PALIER 2 (tests : depuis s10-exercices, npx vitest run defi-s10-neve.test.js)
// 1. sortByEndDate(trials) renvoie un NOUVEAU tableau, de la date de fin la plus proche
//    à la plus lointaine. Le tableau reçu ne doit pas changer (toSorted, localeCompare : semaine 7).
// 2. filterOpenOn(trials, day) renvoie les essais ouverts le jour day :
//    start <= day et day <= end. Le premier et le dernier jour comptent (filter : semaine 7).
// 3. countMessage(count) renvoie la phrase à afficher pour count refuges :
//    0 : "Aucun essai ce week-end. Choisissez une autre date."
//    1 : "1 refuge vous prête une tente ce week-end."
//    3 : "3 refuges vous prêtent une tente ce week-end, triés par date de fin."
// formatDay est fourni : servez-vous-en dans app.js.
//
// PALIER 3 (tests : npx vitest run defi-s10-neve.defi.test.js)
// 4. loadTrials(url) charge le fichier JSON avec fetch et renvoie le tableau.
//    Si la réponse n'est pas ok, elle lève une erreur "Chargement impossible : 404"
//    (avec le vrai code de la réponse) ; si les données ne sont pas un tableau,
//    elle lève une erreur "Données invalides" (fetch et response.ok : semaine 10 ; throw :
//    MDN ; Array.isArray : MDN).

export function sortByEndDate(trials) {
  // TODO: replace the line below with your code.
  return [];
}

export function filterOpenOn(trials, day) {
  // TODO: replace the line below with your code.
  return [];
}

export function countMessage(count) {
  // TODO: replace the line below with your code.
  return '';
}

// Fourni : la date en toutes lettres, "10 janvier 2027" ; "1er février 2027" pour le premier du mois.
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

export function formatDay(isoDate) {
  // "2027-01-10" becomes [2027, 1, 10] (split: week 3).
  const [year, month, day] = isoDate.split('-').map(Number);
  const dayText = day === 1 ? '1er' : String(day);
  // January is month 1, but MONTHS[0].
  return `${dayText} ${MONTHS[month - 1]} ${year}`;
}

export async function loadTrials(url) {
  // TODO (palier 3): replace the line below with your code.
  return [];
}
