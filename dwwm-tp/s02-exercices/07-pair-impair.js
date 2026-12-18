// Exercice 7 — Pair ou impair ?
// Le programme reçoit un nombre entier : node 07-pair-impair.js 12
// Il affiche « 12 est pair » ou, par exemple, « 7 est impair ».
// Si ce n'est pas un nombre, il affiche : nombre invalide
// Indice : l'opérateur % donne le reste d'une division. Testez aussi un nombre négatif.

// Provided line: do not change it.
const n = Number(process.argv[2]);

// TODO: replace the line below with your code.
if (Number.isNaN(n)) {
    console.log('nombre invalide');
} else if (n % 2 === 0) {
    console.log(`${n} est pair`);
} else {
    console.log(`${n} est impair`);
}