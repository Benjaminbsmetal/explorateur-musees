// Exercice 4 — Égalité stricte
// Le programme reçoit deux valeurs : node 04-egalite.js 7 7
// La première reste du texte, la seconde est convertie en nombre.
// Il doit afficher exactement ces deux lignes :
//   texte === nombre : false
//   Number(texte) === nombre : true
// Calculez chaque résultat avec === : n'écrivez pas true ou false à la main.

// Provided lines: do not change them.
const text = process.argv[2];
const number = Number(process.argv[3]);

// TODO: replace the line below with your code.
console.log('À faire', text, number);


const texte = ('7')
const nombre = 7
console.log(texte === nombre);
console.log(Number(texte) === nombre);