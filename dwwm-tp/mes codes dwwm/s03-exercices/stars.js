const words = ['sun', 'moon', 'star'];
let result = '';
for (let i = words.length - 1; i >= 0; i--) {
  result = result + words[i][0];
}
console.log(result);