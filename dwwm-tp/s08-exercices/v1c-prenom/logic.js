// Palier 1 : entraînement — Signer le livre d'or : la logique (jeudi matin)
// checkFirstName(text) renvoie le message d'erreur à afficher, ou '' si le prénom est valide :
// - texte vide, ou seulement des espaces : 'Veuillez écrire votre prénom.' ;
// - plus de 20 caractères (espaces autour retirés) : 'Le prénom compte 20 caractères au plus.' ;
// - sinon : ''.
// Lancez les tests : node --test v1c-prenom.test.js

export function checkFirstName(text) {
  const firstName = text.trim();

  if (firstName === '') {
    return 'Veuillez écrire votre prénom.';

  } else if (firstName.length > 20) {
    return 'Le prénom compte 20 caractères au plus.';

  } else {
    return '';
  }
}