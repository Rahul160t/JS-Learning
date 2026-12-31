const name = 'Rahul'; // String
const age = 19; // Number

// console.log("My name is " + name + "and my age is " + age); // My name is Rahul and my age is 19// Outdated way of concatenating strings
//*****************IMP********************************************************* */
console.log(`My name is ${name} and my age is ${age}`); // My name is Rahul and my age is 19// Modern way of concatenating strings
//********************************************************************************** */
const gameName = new String ('GTA-6'); // String Object

console.log(gameName[0]);// G
console.log(gameName.__proto__);
console.log(gameName.length);// 5
console.log(gameName.toLowerCase());// gta-6
console.log(gameName.charAt(2));// A
console.log(gameName.indexOf('T'));// 1

const newString = gameName.substring(0,3)// Last index is not included in the substring
console.log(newString);// GTA

const anotherString = gameName.slice(-3,5)// Last index is not included in the slice
console.log(anotherString);// A-6

const newString2 = "      Rahul      "
console.log(newString2.trim());// Rahul
console.log(newString2)//      Rahul

const url = "https://www.youtube.com/watch?v%20abc123"

console.log(url.replace('%20','?'))// Replaces the first occurrence of '%20' with '?'

console.log(url.includes('youtube'))// true

const myString = "Rahul-Sambhajirao-Jagtap"
console.log(myString.split('-'))// ['Rahul', 'Sambhajirao', 'Jagtap']
