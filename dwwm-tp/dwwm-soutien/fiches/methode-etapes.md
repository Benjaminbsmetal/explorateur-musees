# Méthode : écrire les étapes en français avant de coder

Devant un exercice, ne commencez pas par le code. Trois temps, toujours
dans cet ordre : **les exemples**, **les étapes en français**, **le code**.
L'exemple ci-dessous va du problème jusqu'au code.

## 1. Le problème

> Écrivez `averageRating(ratings)` : elle reçoit les notes données à un musée
> (de 1 à 5) et renvoie leur moyenne. Une note `0` veut dire « pas de note » :
> on ne la compte pas. S'il n'y a aucune vraie note, elle renvoie `0`.

## 2. Les exemples, à la main (2 min)

Calculez vous-même, sur une feuille, ce que la fonction doit renvoyer :

| Entrée | Calcul à la main | Résultat |
|---|---|---|
| `[4, 0, 5, 3]` | on retire le `0` : (4 + 5 + 3) / 3 | `4` |
| `[0, 0]` | aucune vraie note | `0` |
| `[]` | aucune note | `0` |

Si vous ne savez pas faire le calcul à la main, vous ne saurez pas l'écrire
en code : relisez le problème, ou demandez.

## 3. Les étapes en français (3 min)

Une action par ligne, avec des mots simples, comme pour quelqu'un qui ne
connaît pas JavaScript. Demandez-vous : **avant** la boucle, **pendant**,
**après**.

1. Préparer un total à 0 et un compteur de notes à 0.
2. Pour chaque note du tableau :
3. si la note n'est pas 0 : l'ajouter au total, et ajouter 1 au compteur.
4. Après le tableau : si le compteur vaut 0, renvoyer 0.
5. Sinon, renvoyer le total divisé par le compteur.

Vérifiez les étapes avec les exemples, en suivant chaque ligne à la main :
avec `[4, 0, 5, 3]`, le total finit à 12 et le compteur à 3.

## 4. Les étapes deviennent des commentaires, puis du code

Copiez chaque étape en commentaire, puis écrivez le code **sous** chacune.
Une étape qu'on ne sait pas traduire se découpe en étapes plus petites.

```js
export function averageRating(ratings) {
  // 1. Préparer un total à 0 et un compteur de notes à 0
  let total = 0;
  let count = 0;
  // 2. Pour chaque note du tableau
  for (const rating of ratings) {
    // 3. Si la note n'est pas 0 : l'ajouter au total, compter 1
    if (rating !== 0) {
      total = total + rating;
      count = count + 1;
    }
  }
  // 4. Après le tableau : aucune vraie note, on renvoie 0
  if (count === 0) {
    return 0;
  }
  // 5. Sinon : le total divisé par le compteur
  return total / count;
}
```

## 5. Vérifier

1. Lancez les tests : `node --test nom.test.js`.
2. Un test rouge ? Reprenez **l'exemple** du test, et suivez vos étapes à la
   main : l'erreur est souvent dans une étape, pas dans la syntaxe.
3. Corrigez une chose à la fois, puis relancez.

**À retenir** : des exemples calculés à la main ; une action par ligne, en
français ; chaque étape devient un commentaire, et le code s'écrit dessous.
