// Un faux serveur de musées inventés : chaque fonction répond plus tard,
// avec une promesse. Fichier fourni : ne le modifiez pas.
// Vous n'avez pas à écrire new Promise : lisez seulement les commentaires,
// pour savoir quand la promesse réussit et quand elle échoue.

// Les musées du faux serveur.
const MUSEUMS = [
  { id: 'M01', name: 'Musée des Phares', rooms: 4 },
  { id: 'M02', name: 'Musée de la Laine', rooms: 3 },
  { id: 'M03', name: 'Musée des Horloges', rooms: 5 },
];

// Le temps de réponse du faux serveur, en millisecondes.
const DELAY = 100;

/**
 * Promet le musée qui a cet identifiant.
 * @param {string} id par exemple 'M01'
 * @returns {Promise<{ id: string, name: string, rooms: number }>}
 */
export function getMuseum(id) {
  // new Promise crée la promesse ; elle reçoit deux fonctions :
  // resolve (la promesse réussit) et reject (la promesse échoue).
  return new Promise((resolve, reject) => {
    // setTimeout : la réponse arrive après DELAY millisecondes.
    setTimeout(() => {
      // On cherche le musée demandé (undefined s'il n'existe pas).
      const museum = MUSEUMS.find((item) => item.id === id);
      if (museum === undefined) {
        // Pas de musée : la promesse échoue, avec une erreur.
        // Avec await, cette erreur arrive dans le catch.
        reject(new Error('Musée introuvable'));
      } else {
        // Le musée existe : la promesse réussit.
        // Avec await, on reçoit l'objet du musée.
        resolve(museum);
      }
    }, DELAY);
  });
}

// Le prix d'un billet, en euros, pour chaque musée.
// Le musée M03 n'a pas encore de prix.
const PRICES = { M01: 6, M02: 5 };

/**
 * Promet le prix d'un billet du musée qui a cet identifiant.
 * @param {string} id par exemple 'M01'
 * @returns {Promise<number>}
 */
export function getPrice(id) {
  // Même forme que getMuseum : resolve si le prix existe, reject sinon.
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const price = PRICES[id];
      if (price === undefined) {
        // Pas de prix : la promesse échoue.
        reject(new Error('Prix introuvable'));
      } else {
        // Le prix existe : la promesse réussit, avec un nombre.
        resolve(price);
      }
    }, DELAY);
  });
}
