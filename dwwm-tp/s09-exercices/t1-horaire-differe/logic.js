// Palier 1 — L'horaire, un peu plus tard : la logique (lundi après-midi)
// openingMessage(museum, hour) renvoie un texte :
//   - 'musée de Dinan : ouvert jusqu'à 18 h' quand hour vaut 10, 11… jusqu'à 17 ;
//   - 'musée de Dinan : fermé' pour toutes les autres heures (9, 18, 23…).
// Le nom vient de museum.Nom_officiel. L'horaire (10 h – 18 h) est un exemple, pas une donnée réelle.
// Lancez les tests : node --test t1-horaire-differe.test.js

export function openingMessage(museum, hour) {
  // TODO: replace the line below with your code.
  if(hour >= 10 && hour < 18){
    return `${museum.Nom_officiel} : ouvert jusqu'à 18 h`;
  }
  return `${museum.Nom_officiel} : fermé`;
}