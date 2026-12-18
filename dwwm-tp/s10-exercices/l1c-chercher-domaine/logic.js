// Palier 1 : entraînement — Chercher un domaine (la consigne seule).
// Écrivez et exportez filterByDomain(museums, text) : les musées dont le domaine, en minuscules,
// contient le texte tapé, sans espaces autour, en minuscules. Un texte vide garde tous les musées.
// Puis lancez : npx vitest run l1c-chercher-domaine.test.js
export function filterByDomain(museuns, text){
    // le text sans les espaces autour, en minuscules
    const wanted = text.trim().toLowerCase();
    // filter : on gard les musees dont le domaine contient le texte
    return museuns.filter((museum)=> museum.domain.toLowerCase().includes(wanted));
}