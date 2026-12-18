// Palier 3 — Trier des noms accentués (jeudi après-midi : trier sans modifier)
// sortNames(names) renvoie un NOUVEAU tableau de noms dans l'ordre alphabétique français :
// 'Échirolles' entre 'Dinan' et 'Zillisheim', majuscules et minuscules mélangées.
// Le tableau reçu ne change pas. Cherchez dans MDN la méthode des chaînes qui compare deux textes
// selon une langue. Les tests : node --test t2-trier-noms.defi.test.js

export function sortNames(names) {
  // TODO: replace the line below with your code.
  return names.toSorted((a, b) => a.localeCompare(b, 'fr')
  );
}