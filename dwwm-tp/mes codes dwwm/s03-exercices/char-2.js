const word = "Bonjour";
console.log(word[0]);
console.log(word.length);
console.log(word.toUpperCase());  //BONJOUR

//recherche d'un pattern
console.log(word.includes("jour")); // True
console.log(word.includes("nuit")); // False

//Spliter séparer
console.log(word.split(" "))
const split = console.log("a-b-c".split("-"))
console.log(split[1]);
const join = split.join(" ");
console.log(join)