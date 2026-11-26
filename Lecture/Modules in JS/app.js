// modules 
// 1) Common JS
// 2) ES6 Module 
// 1) Common JS
// const name = require("./math");


// console.log(name)

// let aplha = obj1.aplha;
// let beta = obj1.beta;



// let obj1 = {
//     name: 'something',
//     age: 'something2',
// }

// let {name, age} = obj1;
// console.log(name, age);

// console.log(obj);
// console.log(sub);


const { sum, sub } = require('./math.js');
let result = sum(5, 2);
let result1 = sub(5, 2);

console.log(result);
console.log(result1);
