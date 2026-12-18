// Pas à pas : Ajouter sans modifier (vendredi matin)
// Lancez ce fichier avec : node copies.js
// Données : data.gouv.fr, Licence Ouverte (ministère de la Culture)

// Deux noms de musées
const names = ['musée Unterlinden', "écomusée d'Alsace"];
// Affiche les données de départ
console.log(names);


// ETAPE 1: COPIER UN TABLEAU
// Spread : ... recopie les éléments dans un NOUVEAU tableau
const copy = [...names];
// push ne touche que la copie
copy.push('musée Arthur Rimbaud');
// Affiche l'original, puis la copie
console.log(names, copy);

// ETAPE 2: AJOUTER A LA FIN
// Spread : un nouveau tableau, avec un nom en plus à la fin
const withNew = [...names, "musée de l'Ardenne"];
// L'original n'a pas changé
console.log(names, withNew);

// ETAPE 3: COPIER UN OBJET, UNE PROPROETE CHANGEE
// Un objet : un musée et sa ville
const museum = { name: 'musée Unterlinden', city: 'COLMAR' };
// Spread : un NOUVEL objet, avec une autre ville
const moved = { ...museum, city: 'METZ' };
// L'original garde sa ville
console.log(museum, moved);

// ETAPE 4: TRIER UNE COPIE : LA DEUXIEME FACON
// Visites de trois musées
const visits = [51775, 3165, 29212];
// Spread puis sort : on trie la copie, pas l'original
const sorted = [...visits].sort((a, b) => a - b);
// Deuxième façon de trier sans modifier le tableau reçu
console.log(visits, sorted);

// ETAPE 5: CREER UNE COPIE UPDATED AVEC LE TOTAL 165484
// ON AFFICHE MUSEUM ET UPDATE
// ON DOIT VOIR MUSEUM SANS TOTAL ET UPDATE AVEC UN TOTAL

const updated = { ...museum, total: 165484};

console.log(museum, updated);
