// Palier 2 — Quand la réponse n'est pas ok : la logique (jeudi matin, semaine 10)
// loadResult(url) est une fonction async qui renvoie toujours un objet :
// - si la réponse n'est pas ok : { ok: false, status: le code de statut } (par exemple { ok: false, status: 404 }) ;
// - sinon : { ok: true, museums: le tableau data de la réponse }.
// Lancez les tests depuis s10-exercices : npx vitest run f3-reponse-pas-ok.test.js

export async function loadResult(url) {
  // TODO: replace the line below with your code.
  return { ok: true, museums: [] };
}
