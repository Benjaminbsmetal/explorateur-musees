export function firsstLongWord((words, minLength) {
    return words.find((word)=> word.length >= minLength);
})