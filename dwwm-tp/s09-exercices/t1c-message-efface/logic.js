// Palier 1 : entraînement — Le message qui s'efface : la logique (lundi après-midi)
// confirmationMessage(museum) renvoie « nom ajouté aux favoris », par exemple :
// 'musée de Dinan ajouté aux favoris'. Le nom vient de museum.Nom_officiel.
// Lancez les tests : node --test t1c-message-efface.test.js

export function confirmationMessage(museum) {
  // TODO: replace the line below with your code.
  return `${museum.Nom_officiel} ajouté aux favoris`;
}