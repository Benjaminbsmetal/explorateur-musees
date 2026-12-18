export function museumLabels(museums) {
  return museums.map(museum => {
    return `${museum.name} (${museum.city})`;
  });
}

export function countInCity(museums, city) {
  let count = 0;
    for (const museum of museums) {
    if (museum.city === city) {
      count++;
    }
  }
    return count;
}