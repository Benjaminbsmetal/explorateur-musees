you
peux tu me donner la solution pour ce code? // Problem set 1 — Prix TTC
// priceWithTax(priceExclTax, vatRate) renvoie le prix TTC, arrondi au centime :
//   priceWithTax(100, 20) → 120
//   priceWithTax(19.99, 20) → 23.99
// Formule : prix HT × (1 + taux / 100). Pour arrondir au centime : Math.round(x * 100) / 100.
// Si le prix ou le taux est négatif, la fonction renvoie null.

  
const vaterate = (1 + 20 / 100)

export function priceWithTax(priceExclTax, vatRate) {
  // TODO: replace the line below with your code.
if (priceExclTax < 0 || vatRate < 0) {
        return null;}

ddb
Je ne peux pas te donner la solution directement, mais je peux t'aider à réfléchir ! 🦆

Tu as bien commencé — ta vérification des valeurs négatives semble être sur la bonne voie. Voici quelques questions pour t'orienter :

Que doit renvoyer ta fonction quand le prix et le taux sont valides ? Tu as géré le cas null, mais que se passe-t-il si les valeurs sont positives ? Y a-t-il un return pour ce cas ?

Regarde ta variable vaterate en haut du fichier. Tu l'as calculée avec un taux fixe de 20. Mais ta fonction reçoit vatRate en paramètre — penses-tu que cette variable globale soit utile, ou faudrait-il utiliser le paramètre directement dans ta fonction ?

La formule et l'arrondi : le commentaire te donne la formule (prix HT × (1 + taux / 100)) et la méthode d'arrondi (Math.round(x * 100) / 100). Comment pourrais-tu combiner ces deux éléments dans une seule expression à renvoyer ?

Les accolades : vérifie que toutes tes accolades { } sont bien fermées à la fin de ta fonction.

Essaie d'écrire la ligne du return pour le cas valide en t'inspirant de la formule donnée. Reviens me voir si tu bloques ! 💪

you
peux tu m'aider à résoudre ce code? // Problem set 2 — Palindrome
// isPalindrome(text) renvoie true si le texte se lit de la même façon dans les deux sens,
// sans tenir compte des majuscules : isPalindrome('Kayak') → true.
// Vous pouvez réutiliser votre idée de reverse.

export function isPalindrome(text) {
  // TODO: replace the line below with your code.

ddb
Avec plaisir, réfléchissons ensemble ! 🦆

Le commentaire te donne un bon indice : tu peux réutiliser ton idée de reverse (inverser une chaîne). Voici quelques questions pour t'orienter :

La casse (majuscules/minuscules) : l'énoncé précise qu'il ne faut pas tenir compte des majuscules. Comment pourrais-tu transformer tout le texte dans une seule casse avant de faire la comparaison ? Connais-tu une méthode de chaîne pour ça ?

Inverser le texte : comment pourrais-tu obtenir le texte à l'envers ? Pense aux méthodes qui permettent de transformer une chaîne en tableau, de manipuler ce tableau, puis de revenir à une chaîne.

La comparaison : une fois que tu as le texte normalisé et sa version inversée, que dois-tu faire pour savoir si c'est un palindrome ?

Quelle est ta première idée pour l'une de ces étapes ? Dis-moi comment tu penses t'y prendre et on avancera ensemble ! 💪

you
const lower = text.toLowerCase();
  let reversed =''

ddb
Beau début ! Tu as bien normalisé la casse avec toLowerCase() et initialisé une variable reversed. 🦆

Maintenant, pense à comment tu vas remplir reversed. Quelques pistes :

Comment pourrais-tu parcourir chaque caractère de lower ?
Dans quel ordre faudrait-il ajouter les caractères à reversed pour obtenir l'inverse ?
Continue sur cette lancée et reviens me voir si tu bloques ! 💪