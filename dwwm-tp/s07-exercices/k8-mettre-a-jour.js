// Palier 2 — Mettre à jour un musée de la liste (vendredi matin : map et spread)
// renameMuseum(museums, id, newName) renvoie un NOUVEAU tableau où le musée d'identifiant id
// a le nom newName ; les autres musées sont inchangés, et le tableau reçu aussi.
// Outils : map, et { ...museum, name: newName } pour le musée concerné.

export function renameMuseum(museums, id, newName) {
    return museums.map(museum => museum.id === id ? { ...museum, name: newName }: museum);
}
