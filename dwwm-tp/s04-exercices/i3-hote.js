// Lundi (si le temps le permet) — Inspecteur réseau 3 : le nom d'hôte
// hostOf(address) renvoie le nom d'hôte de l'adresse (celui que le DNS traduit en adresse IP) :
//   hostOf('https://www.exemple.fr:8080/page?q=js') → 'www.exemple.fr'
// Si le texte n'est pas une adresse valide, elle renvoie null.
// Outil : new URL(address).hostname

export function hostOf(address) {
  // TODO: replace the line below with your code.

  if (URL.canParse(address)) {
    return new URL(address).hostname;
  } else {
    return null;
  }
}
