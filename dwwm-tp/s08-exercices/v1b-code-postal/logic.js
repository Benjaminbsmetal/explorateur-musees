// Palier 1 : entraînement — Le code postal : la logique (jeudi matin)
// checkPostcode(text) renvoie le message d'erreur à afficher, ou '' si le code postal est valide :
// - texte vide, ou seulement des espaces : 'Veuillez écrire un code postal.' ;
// - pas exactement 5 caractères (espaces autour retirés) : 'Le code postal compte 5 caractères.' ;
// - sinon : ''.
// Lancez les tests : node --test v1b-code-postal.test.js

export function checkPostcode(text) {
  // TODO: replace the line below with your code.
  const postcode = text.trim();
  if (postcode === ``){
    return `Veuillez ecrire un code postal.`;
  }
  if (postcode.length !== 5){
    return `Le code postal compte 5 caracteres.`
  }
  return ``;
}