// Part 3 (see README.md). The form, the message and the three fields are already selected.
import { emptyFieldNames } from './logic.js';

const form = document.querySelector('#formulaire');
const message = document.querySelector('#message');
const inputs = [
  form.querySelector('#musee'),
  form.querySelector('#ville'),
  form.querySelector('#annee'),
];

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // TODO: the array fields, the for...of loop, then the message.
  console.log('À écrire', inputs, emptyFieldNames, message);
});
