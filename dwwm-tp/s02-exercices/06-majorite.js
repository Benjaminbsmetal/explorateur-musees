// Exercice 6 — Majeur ou mineur ?
// Le programme reçoit un âge : node 06-majorite.js 18
// Il affiche « majeur » à partir de 18 ans, « mineur » sinon.
// Si l'âge n'est pas un nombre, ou s'il est négatif, il affiche : âge invalide
// Pensez au cas limite : 18 ans (souvenez-vous du bug de la semaine 1).

// Provided line: do not change it.
const age = Number(process.argv[2]);

// TODO: replace the line below with your code.
console.log('À faire', age);



if (Number.isNaN(age)||age < 0) {
    console.log('âge invalide')
} else if (age >= 18) {
    console.log('majeur')
} else  (age < 18) {
    console.log('mineur')
}