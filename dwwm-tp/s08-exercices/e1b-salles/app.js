// Palier 1 : entraînement — La visite, salle par salle (lundi après-midi : les événements)
// Un exercice complet : vous modifiez un peu les trois fichiers.
// 1. index.html : après le premier bouton, ajoutez
//    <button id="retour" type="button" class="secondaire">Revenir à l'entrée</button>.
// 2. style.css : à la fin, écrivez la classe .secondaire : color: #1f5fbf; et background: #ffffff;
// 3. app.js : déclarez le numéro de la salle, qui va changer : let room = 1;
// 4. app.js : clic sur « Salle suivante » : le numéro augmente de 1 et s'affiche dans #salle.
// 5. app.js : clic sur « Revenir à l'entrée » : le numéro revient à 1 et s'affiche.
// Vérifiez dans le navigateur : 2 clics donnent la salle 3 ; le retour donne la salle 1 ;
// au clavier aussi (Tab jusqu'au bouton, puis Entrée).

let room = 1;

const salle = document.querySelector("#salle");

const suivante = document.querySelector("#suivante");

const retour = document.querySelector("#retour");

suivante.addEventListener("click", function () {
  room = room + 1;
  salle.textContent = room;
});

retour.addEventListener("click", function () {
  room = 1;
  salle.textContent = room;
});