// Defi de la semaine 11, palier 3 : la date de maintenant (fourni, ne le modifiez pas).
// Pour essayer un autre jour ou une autre heure, ajoutez une date d'essai a l'adresse de la page :
// index.html?date=2026-12-18T19:40 (le vendredi 18 decembre 2026 a 19 h 40).

export function now() {
  const trial = new URLSearchParams(window.location.search).get('date');
  if (trial === null) {
    return new Date();
  }
  return new Date(trial);
}
