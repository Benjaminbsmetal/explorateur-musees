// visitMessage(id, visitors) attend le musée, puis le prix d'un billet,
// et renvoie le message de la visite, avec le prix total.
// Exemple : visitMessage('M01', 3) donne 'Musée des Phares : 3 billets, 18 euros'.
// Si une des deux promesses échoue : 'Erreur : ' suivi du texte de l'erreur
// ('Erreur : Musée introuvable' ou 'Erreur : Prix introuvable').
// Si visitors est plus petit que 1 : 'Erreur : nombre de billets invalide',
// sans rien attendre.
// Tests : npx vitest run logic.test.js
import { getMuseum, getPrice } from './api.js';

export async function visitMessage(id, visitors) {
  // A ECRIRE : la fonction entière (voir le README.md)
  return '';
}
