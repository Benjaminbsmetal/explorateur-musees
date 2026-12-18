// The museum shown by the page. Already written: do not change it.
const museum = {
  name: 'Musée des phares et balises',
  city: 'Ouessant',
};

// Write the steps of README.md below.
// le nom du musée dans la carte
const nameElement = document.querySelector('#name');
// la ville du musée
const  cityElement = document.querySelector('#ville');
// le bouton visité
const visitedButton = document.querySelector('#visite');
// la carte entière
const card = document.querySelector('#carte');

// le nom vient de l'objet museum
nameElement.textContent = museum.name;
// la ville aussi
cityElement.textContent = museum.city;

// au clic sur le bouton visite
visitedButton.addEventListener('click', () => {
  // la carte prend la classe des musées visités
  card.classList.add('carte--visitee');
// le texte du bouton change
visitedButton.textContent = 'déjavisité';
});