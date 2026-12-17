// Defi de la semaine 11 : la logique. Consignes completes : la page du vendredi 18/12 apres-midi.

// Palier 2 : suivre une equipe.
// Une equipe (team) est decrite dans classement.js : { id, name, rank, played, won, lost, points }.
//
// 1. findTeam(teams, id) renvoie l'equipe dont l'id vaut id, ou null si aucune ne correspond.
// 2. pointsBehind(teams, team) renvoie le nombre de points qui manquent a team pour rejoindre
//    l'equipe qui en a le plus : 0 pour l'equipe en tete. Le tableau teams peut etre dans n'importe quel ordre.
// 3. followText(teams, id) renvoie la phrase affichee sous la liste :
//    - aucune equipe pour cet id : "Aucune équipe suivie : choisissez un club dans la liste."
//    - l'equipe en tete : "Les Martinets : 1re place, en tête avec 13 points."
//    - les autres : "Les Lucioles : 2e place, 12 points, à 1 point de la tête."
//      (avec un s a point a partir de 2 : "à 5 points de la tête.")
// Lancez les tests depuis s11-exercices : npx vitest run defi-s11-preau.test.js

export function findTeam(teams, id) {
  // TODO: replace the line below with your code.
  return null;
}

export function pointsBehind(teams, team) {
  // TODO: replace the line below with your code.
  return 0;
}

export function followText(teams, id) {
  // TODO: replace the line below with your code.
  return '';
}

// Palier 3 : en direct ?
// Un match (game) est decrit dans matchs.js : { id, day, start: 'HH:MM', end: 'HH:MM', teams }.
// day suit Date.getDay() : 0 = dimanche ... 5 = vendredi.
//
// 4. toMinutes(time) renvoie le nombre de minutes depuis minuit : toMinutes('19:30') vaut 1170.
// 5. isLiveAt(game, date) renvoie true si le match est en direct a cette date et a cette heure :
//    le bon jour, a partir du coup d'envoi (start) ; deja fini a l'heure de fin (end).
// 6. statusText(game, date) renvoie le texte de l'etiquette :
//    "En direct" pendant le match ; "Terminé" le jour du match, a partir de l'heure de fin ;
//    sinon "Coup d'envoi à 19:30" (l'heure du coup d'envoi du match).
// Lancez les tests depuis s11-exercices : npx vitest run defi-s11-preau.defi.test.js

export function toMinutes(time) {
  // TODO: replace the line below with your code.
  return 0;
}

export function isLiveAt(game, date) {
  // TODO: replace the line below with your code.
  return false;
}

export function statusText(game, date) {
  // TODO: replace the line below with your code.
  return '';
}
