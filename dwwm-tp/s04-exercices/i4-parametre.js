// Lundi (si le temps le permet) — Inspecteur réseau 4 : un paramètre de l'adresse
// queryParam(address, name) renvoie la valeur du paramètre name dans l'adresse :
//   queryParam('https://exemple.fr/recherche?q=js&page=2', 'page') → '2'
// Si le paramètre est absent, ou si l'adresse n'est pas valide, elle renvoie null.
// Outil : new URL(address).searchParams.get(name)

export function queryParam(address, name) {
  // TODO: replace the line below with your code.

  if (URL.canParse(address)) {
    return new URL(address).searchParams.get(name);
  } else {
    return null;
  }
}