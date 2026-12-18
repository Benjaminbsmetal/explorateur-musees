// Palier 1 — Le titre et le lieu (lundi matin : le DOM)
// Affichez les informations de ce musée dans la page, avec querySelector et textContent :
// 1. le nom dans le <h1 id="titre"> ;
// 2. la ville dans le <p id="ville"> ;
// 3. « Département : Finistère » dans le <p id="departement">.
// Vérifiez dans le navigateur (Live Preview) : plus aucun texte « à remplacer ».

const museum = {
  name: 'musée bigouden',
  city: "Pont-l'Abbé",
  department: 'Finistère',
};
console.log(museum);

const title = document.querySelector('#titre');
title.textContent = museum.name;

document.querySelector('#ville').textContent = museum.city


document.querySelector('#departement').textContent =
  'Département : ' + museum.department;