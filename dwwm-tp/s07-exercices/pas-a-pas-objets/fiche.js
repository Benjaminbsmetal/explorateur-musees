// Pas à pas : La fiche d'un musée (mardi après-midi)
// Lancez ce fichier avec : node fiche.js
// Données : data.gouv.fr, Licence Ouverte (ministère de la Culture)

// ETAPE 1: Création de l'object muséum
const museum = {
  // Propriété : la clé name, puis sa valeur
  name: 'musée Unterlinden',
  // Propriété : la ville
  city: 'COLMAR',
  // Propriété : les visites de 2019
  total: 165484,
};
// Affiche tout l'objet
console.log(museum);

// ETAPE 2: Lire des propriétées
// Le point lit une propriété : objet.clé
console.log(museum.name);
// La ville du musée
console.log(museum.city);
// Une clé qui n'existe pas donne undefined
console.log(museum.country);

// ETAPE 3: Modifier, Ajouter
// Affectation : change la valeur d'une propriété
museum.total = 170000;
// Nouvelle clé : la propriété est ajoutée
museum.department = 'Haut-Rhin';
// Affiche tout l'objet
console.log(museum);

// ETAPE 4: Tableau d'oblets
// Tableau d'objets : trois musées
const museums = [
  // Chaque élément est un objet
  { name: 'musée Arthur Rimbaud', total: 29212 },
  { name: "musée de l'Ardenne", total: 51775 },
  { name: 'musée du château-fort', total: 59853 },
];
// map : le nom de chaque musée
console.log(museums.map((item) => item.name));

// ETAPE 5: Exrcices
console.log(museums.find((item) => item.total > 50000));
