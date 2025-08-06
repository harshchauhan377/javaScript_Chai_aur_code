const score = 400
console.log(score)

const balance = new Number(100)     // defining type Number 
console.log(balance)

console.log(balance.toString().length); // we have changes NUMBER type to STRING and getting ts length


//********** */
// toFixed() :- toFixed() is a method used on Number objects to specify how many digits should appear after the decimal point.
console.log(balance.toFixed(2)); // 100 -> 100.00

/*********** */
// toPrecision() :- keeps n total significant digits (both before and after the decimal)
const otherNumber = 23.8966
console.log(otherNumber.toPrecision(3)); // 23.9
const otherNumber1 = 123.8966
console.log(otherNumber1.toPrecision(3)); // 124
/*********** */

//  Difference from toFixed():
//  toFixed(n) → keeps n digits after decimal
//  toPrecision(n) → keeps n total significant digits (both before and after the decimal)
/*********** */


// toLocaleString() -: 1000000 -> 10,00,000
const hundreds = 1000000
console.log(hundreds.toLocaleString()) // return in US value     1,000,000
console.log(hundreds.toLocaleString('en-IN')) // return in INdian value     10,00,000



// ++++++++++++++++++++++++++++++++++++++++++ MAths ++++++++++++++++++++++++++++++++++++++++++++++++
// mahts lib come with javaScript by default

// console.log(Math);
// console.log(Math.abs(-4)); // 
// console.log(Math.round(4.5))
// console.log(Math.ceil(4.5)) // 5 // while roundOf if we want upper Value 
// console.log(Math.floor(4.5)) // 4 // while roundOf if we want lower Value
// console.log(Math.max(4,2,3,1,5,8)) // max 
// console.log(Math.min(4,2,3,1,5,8)) /// min

console.log(Math.random()); // value will be between 0 and 1
console.log((Math.random() * 10) + 1); // value will be between 0 and 10 and adding 1 will keep it in near 1 not like zero like 0.004 , so thats why we added one 
console.log(Math.floor(Math.random() * 10) + 1); 

// we will define min and max , in some cases they are required so
const min = 10 ;
const max = 20 ;
console.log(Math.floor(Math.random() * (max - min + 1)) + min);