// The display: it reads the form and writes in the page, with the help of logic.js.
import { thanksMessage, checkName, checkPlaces, bookingLabel } from './logic.js';

// The form, its two fields, the message and the list of the page
const form = document.querySelector('#formulaire');
const nameField = document.querySelector('#nom');
const placesField = document.querySelector('#places');
const message = document.querySelector('#message');
const bookings = document.querySelector('#reservations');

// Step 1 - TODO: type the listener of step 1 here (README.md, "Etape 1").
