// Palier 2 — Un message pour le visiteur : l'affichage (mardi après-midi). Les lignes import sont déjà écrites.
// Quand les tests sont au vert, écoutez l'événement submit du formulaire, avec une fonction async :
// 1. empêchez le rechargement de la page ; écrivez « Recherche... » dans result ;
// 2. attendez cityMessage(field.value), puis écrivez le texte reçu dans result.
// Vérifiez dans le navigateur : « M0194 », puis rien, puis « M9999 ».
import { cityMessage } from './logic.js';

const form = document.querySelector('#formulaire');
const field = document.querySelector('#champ');
const result = document.querySelector('#resultat');
console.log(form, field, result, cityMessage);
