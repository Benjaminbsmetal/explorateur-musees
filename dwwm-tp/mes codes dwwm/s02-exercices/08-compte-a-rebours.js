// Exercice 8 — Compte à rebours
// Le programme reçoit un nombre : node 08-compte-a-rebours.js 3
// Il affiche, une valeur par ligne :
//   3
//   2
//   1
//   Décollage !
// Si ce n'est pas un nombre, ou s'il est négatif, il affiche : nombre invalide
//
// Étape 1 : écrivez-le avec une boucle while. Tous les tests passent, sauf le dernier.
// Étape 2 : réécrivez la boucle avec for. Le dernier test vérifie que vous utilisez for.

// Provided line: do not change it.
const start = Number(process.argv[2]);

// TODO: replace the line below with your code.
console.log('À faire', start);
if (Number.isNaN(start) || start < 0) {
    console.log('nombre invalide');
}
else {
for (let n = start; n !== 0; n--) {
    console.log(n);
}
    console.log(n = 0 "Décollage!!!")
}
