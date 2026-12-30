// 1.Primitive (Pass by Value) Data Types
// 7 Types: String, Number, Boolean, Null, Undefined, Symbol, BigInt


const score = 100; // Number
const scorevalue = 100.3; // Number

const isLoggedIn = false; // Boolean
const outsidetemperature = null; // Null
let userEmail; // Undefined

const id = Symbol('123'); // Symbol
const anotherId = Symbol('123'); // Symbol
console.log(id === anotherId); // false

const bigNumber = 3456789012345678901234567890n; // BigInt

// 2.Reference (Pass by Reference) Data Types OR Non-Primitive Data Types
// Array, Object, Function

const heros = ['Shaktiman', 'Naagraj', 'Doga']; // Array

let myObj = {
    name: "Rahul",
    age: 19,
}

const myFunction = function() {
    console.log("Hello World");
}

// console.log(typeof outsidetemperature)//object
// console.log(typeof id)//symbol
// console.log(typeof bigNumber)//bigint
// console.log(typeof myFunction)//function    
// console.log(typeof heros)//object
// console.log(typeof myObj)//object   

// JavaScript is a dynamically typed language, which means you don't have to declare the data type of a variable explicitly. The data type is determined automatically based on the value assigned to the variable.


