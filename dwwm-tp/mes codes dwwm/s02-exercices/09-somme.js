// Exercice 9 — La somme
// Le programme reçoit un nombre entier n : node 09-somme.js 4
// Il affiche la somme 1 + 2 + … + n :
//   La somme de 1 à 4 vaut 10
// Utilisez une boucle for.
// Si ce n'est pas un nombre, ou s'il est inférieur à 1, il affiche : nombre invalide

// Provided line: do not change it.
const n = Number(process.argv[2]);
// TODO: replace the line below with your code.
if (Number.isNaN(n) || n < 1) {
    console.log('nombre invalide');
}
        for (let n = 1; n <= 10; n + n){
            console.log(n);
    }
    console.log(n = 10 "somme)"