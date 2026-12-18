// ECF — Partie machine, exercice 3 : le sigle
// acronym(text) renvoie la première lettre de chaque mot, en majuscules :
//   acronym('Développeur Web Web Mobile') → 'DWWM'
// Les mots sont séparés par un seul espace. Un texte vide donne un texte vide.

export function acronym(text) {
  // TODO: replace the line below with your code.

  if (text.length === 0){
    return '';
  }
  let result = '';
  for(const word of text.spit(' ')){
    result = result + word[0].toUpperCase();
  }
return result;
}

console.log(acronym('toto dit bonjour'));