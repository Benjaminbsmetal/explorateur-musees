// Defi de la semaine 11, palier 3 : les matchs du vendredi soir (fourni, ne le modifiez pas).
// day : le jour du match, dans l'ordre de Date.getDay() : 0 = dimanche, 1 = lundi ... 5 = vendredi, 6 = samedi.
// start : le coup d'envoi ; end : la fin du creneau du match ('HH:MM').
// teams : les deux equipes, avec l'identifiant de leur ligne dans le tableau du classement (data-equipe).

export const GAMES = [
  { id: 'match-1', day: 5, start: '19:00', end: '19:25', teams: ['grues', 'hiboux'] },
  { id: 'match-2', day: 5, start: '19:30', end: '19:55', teams: ['martinets', 'lucioles'] },
  { id: 'match-3', day: 5, start: '20:00', end: '20:25', teams: ['ricochets', 'cigales'] },
];
