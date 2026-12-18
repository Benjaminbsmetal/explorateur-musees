// Lundi — Exercice 2 : aire d'un rectangle
// La fonction rectangleArea(width, height) renvoie l'aire du rectangle (largeur × hauteur).
// Si une dimension est négative, elle renvoie null.

export function rectangleArea(width, height) {
  // TODO: replace the line below with your code.
if (width < 0 || height < 0){
  return null;
}
return width * height;
}
const result = rectangleArea(2, 5);


console.log(result);