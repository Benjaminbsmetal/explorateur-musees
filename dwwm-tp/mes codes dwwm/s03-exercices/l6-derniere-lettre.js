// Lundi — Débogage 3 : la dernière lettre
// lastLetter(word) doit renvoyer la dernière lettre du mot : lastLetter('chat') → 't'.
// Si word n'est pas un texte, ou s'il est vide, elle doit renvoyer null.
// Ce code contient DEUX problèmes : un résultat faux, et une erreur quand word est absent.

export function lastLetter(word) {
    if (typeof word !== 'string' || word.length === 0) {
        return null;
    }

    return word[word.length - 1];
}


console.log(lastLetter('chat'));
 

