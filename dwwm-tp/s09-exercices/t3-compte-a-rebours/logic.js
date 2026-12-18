// Palier 2 — Le compte à rebours : la logique (lundi après-midi)
// countdownSteps(from) renvoie le tableau des textes à afficher, un par seconde :
//   countdownSteps(3) renvoie ['3', '2', '1', 'Ouvert !']
//   countdownSteps(1) renvoie ['1', 'Ouvert !']
// Les nombres sont des textes (`${n}` donne le texte du nombre n) ; le dernier élément est 'Ouvert !'.
// Lancez les tests : node --test t3-compte-a-rebours.test.js

export function countdownSteps(from) {
  const steps = [];

  for (let n = from; n >= 1; n--) {
    steps.push(`${n}`);
  }

  steps.push('Ouvert !');
  return steps;
}