//reduce ()
// some()
// forEach()
// every()
// indexof()
// includes()



 

/*
const array = [1, 2, 3, 4];
const inicio = 0;
const resultado = array.reduce((soma, valor) => soma + valor, inicio)

console.log(resultado);

const array1 = [10, 25, 30, 5];
const resultado1 = array1.reduce ((soma, valor) => soma + (valor * 0.9), 0);
console.log(resultado);
*/
const numPar = [1, 3, 5, 8].some(num => num % 2 == 0);
console.log(numPar); // true

let idades = [12, 15, 17, 19].some(num => num >= 18);
console.log(idades);

const array = [2, 4, 6, 8];
const resultado = array.every(item => item % 2 === 0);
console.log(resultado);

const array1 = [7, 8, 9, 6];
resultado1 = array.every(num => num => 6);
console.log(resultado1);


const array2 = ["a", "b", "c",];
posicao = array2.indexOf("c");
console.log(posicao); // 2

const array3 = ["maçã", "banana", "uva"];
const index = array3.indexOf("banana");
console.log(index);

const array4 = [10, 20, 30, 40];
const index1 = array4.indexOf(25);
console.log(index1); // -1

const hasNumber = index === -1 ? "o número 25 não está no array" : "o número 25  está no array"
console.log(hasNumber);// o número 25  está no array

const array5 = [1, 2, 3, 4];
console.log(array5.includes(3));

const array6 = ["azul", "vermelho", "verde"];
const exists = array6.includes("amarelo");
console.log(exists);

console.log(Array.isArray([]));