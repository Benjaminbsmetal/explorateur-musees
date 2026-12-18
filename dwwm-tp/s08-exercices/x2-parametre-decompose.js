// Palier 2 — Décomposer dans les paramètres (mardi après-midi)
// shortCard reçoit un musée et renvoie « nom (ville) » : 'musée bigouden (Pont-l'Abbé)'.
// Décomposez directement dans les parenthèses de la fonction, en renommant :
// Nom_officiel devient name, Ville devient city. Le corps n'a qu'une ligne : return.
// Lancez les tests : node --test x2-parametre-decompose.test.js

export function shortCard({Nom_officiel : name, Ville:city}) {
  // TODO: replace the line below with your code.

  return '${name} (${city})';
}
