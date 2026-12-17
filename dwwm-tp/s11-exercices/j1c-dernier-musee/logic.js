export function lastVisit(museum) {
  return {
    id: museum.Identifiant,
    name: museum.Nom_officiel,
  };
}

export function readLast(text) {
  if (text === null) {
    return null;
  }

  return JSON.parse(text);
}