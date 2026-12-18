// une variable créee dans une fonction est 
// accessible que dans cette fontion
// pas en dehors
function double(n){
    const result = n * 2;
    return result;
}
console.log(double(3));
//console.log(result);
const x = 1
if(true){
    const x = 1;
}
console.log(x);