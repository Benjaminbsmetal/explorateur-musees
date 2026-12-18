// museumMessage(id) attend le musée demandé, puis renvoie un message.
// Exemple : 'M01' donne 'Musée des Phares : 4 salles'.
// Si le musée n'existe pas, la promesse de getMuseum échoue :
// la fonction renvoie alors 'Erreur : Musée introuvable'.
// Suivez les étapes du README.md. Tests : npx vitest run logic.test.js
import { getMuseum } from './api.js';

export async function museumMessage(id) {
  // try : on essaie ; si une promesse échoue, on passe dans catch
  try {
    // Etape 1 : tapez ici les deux lignes du README (await)

    // Etape 2 : complétez cette ligne (le nom, puis le nombre de salles)
    // A ECRIRE : return `${...} : ${...} salles`;
    return '';
  } catch (error) {
    // Etape 3 : renvoyez 'Erreur : ' suivi du texte de l'erreur
    return '';
  }
}
