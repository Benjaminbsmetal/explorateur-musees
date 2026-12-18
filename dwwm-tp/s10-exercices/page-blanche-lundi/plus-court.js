export function shortestWord(words) {
    if (words.length === 0){
    return undefined;
    }
    let shortest = words[0];

    for (const word of words) {
        if(word.length < shortest.length) {
            shortest = word;
        }
    }
    return shortest;
}