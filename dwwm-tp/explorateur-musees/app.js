// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.

import { museumLabel, searchMuseums, toggleFavorite, favoritesLabel } from './logic.js';
// api.js construit l'adresse de la requête
import { buildMuseumsUrl } from './api.js';
// loading.js demande les musées à cette adresse
import { loadMuseums } from './loading.js';
import { FAVORITES_KEY, readFavorites } from './favorites.js';


const stateBox = document.querySelector('#etat');
const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const searchForm = document.querySelector('#recherche');
const searchInput = document.querySelector('#champ-recherche');
const searchMessage = document.querySelector('#erreur-recherche');
const favoritesText = document.querySelector('#favoris');

// Le tableau des musées : vide avant la réponse
let museums = [];

// US-7 : au chargement, les favoris enregistrés
let favorites = readFavorites(localStorage.getItem(FAVORITES_KEY));

function renderMuseums(museums) {
  list.replaceChildren();
  summary.textContent =
    `${museums.length} musée${museums.length > 1 ? 's' : ''}`;

  searchMessage.textContent = museums.length === 0
    ? 'Aucun musée ne correspond à votre recherche.'
    : '';

  for (const museum of museums) {
    const item = document.createElement('li');
    const museumButton = document.createElement('button');
    const favoriteButton = document.createElement('button');

    museumButton.type = 'button';
    museumButton.textContent = museumLabel(museum);

    favoriteButton.type = 'button';
    favoriteButton.textContent = favorites.includes(museum.Identifiant)
      ? 'Retirer des favoris'
      : 'Ajouter aux favoris';

    favoriteButton.addEventListener('click', () => {
      favorites = toggleFavorite(favorites, museum.Identifiant);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

      favoriteButton.textContent = favorites.includes(museum.Identifiant)
        ? 'Retirer des favoris'
        : 'Ajouter aux favoris';

      favoritesText.textContent = favoritesLabel(favorites.length);
    });

    item.append(museumButton, favoriteButton);
    list.append(item);
  }
}

function updateSearch() {
  const found = searchMuseums(museums, searchInput.value);
  renderMuseums(found);
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateSearch();
});

async function start() {
  stateBox.textContent = 'Chargement des musées...';

  try {
    const received = await loadMuseums(buildMuseumsUrl());

    if (received === null) {
      stateBox.textContent = 'Serveur en panne. Réessayez plus tard.';
      return;
    }

    museums = received;
    stateBox.hidden = true;
    renderMuseums(museums);
  } catch (error) {
    console.error(error);
    stateBox.textContent = 'Pas de connexion. Rechargez la page.';
  }
}

favoritesText.textContent = favoritesLabel(favorites.length);
start();