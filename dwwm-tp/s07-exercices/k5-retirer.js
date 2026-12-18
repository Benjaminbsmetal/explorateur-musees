// Palier 3 — Retirer sans modifier (vendredi matin : le spread)
// withoutIndex(list, index) renvoie un NOUVEAU tableau sans l'élément à la position index.
//   withoutIndex(['a', 'b', 'c'], 1) → ['a', 'c']

export function withoutIndex(list, index) {
    return [...list.slice(0, index), ...list.slice(index + 1)];
}