// Lundi (si le temps le permet) — Inspecteur réseau 2 : adresse sécurisée ?
// isSecureUrl(address) renvoie true si l'adresse utilise HTTPS, false sinon.
// Si le texte n'est pas une adresse valide, elle renvoie false.
// Outils : URL.canParse(address) dit si l'adresse est valide ;
//          new URL(address).protocol vaut 'https:' pour une adresse HTTPS.




export function isSecureUrl(address) {
  // TODO: replace the line below with your code.

    if (!URL.canParse(address)) {
        return false;
    }

    return new URL(address).protocol === ('https:');
}
