//*************************************** Strings ********************************************/\
const name = "hitesh"
const age = 21

// console.log(name + age + "-08-2004"); // outdated Syntex

// `` -> backtikes
// console.log(`My name is ${name} and my age is ${age}`); // template literals





const gameName = new String("harsh-Chauhan") // it make key : value pair inside objects
// console.log(gameName[0]); // return 1st char at 0th position
// console.log(gameName.__proto__); // objects

// console.log(gameName.length); // 6
// console.log(gameName.toUpperCase()); // HARSHC ***but orignal value remain Same 
// console.log(gameName.charAt(4)); // charAt which position
// console.log(gameName.indexOf('r')); // index of character

// go throw from string method help in interview





// substring
const newString = gameName.substring(0,4); // 0-4 mean it will go 0-3 ,,, last will be left 
console.log(newString);




// slice :- we can give negative value in it and it will trace in reverse
// slice(start , end) || if start > end , return empty String "" 
// h a r s h - c h a u  h  a n
// 0 1 2 3 4 5 6 7 8 9 10 11 12
// -11 to -1

const anotherString = gameName.slice(-8,9); // -cha
console.log(anotherString);




//trim() :- remove unwanted space from the string
const newStringOne = "         harsh    "
const trimString = newStringOne.trim(); // remove space from both side
console.log(newStringOne);
console.log(trimString);




// replace 
// if there is an space in url , browser will convert it into %20 bcoz browser didn't know about spaces in url coding
const url = "hhtps://harsh.com/harsh%20chauhan"

console.log(url.replace('%20','-'))




// include :- wheather a string is present or not return in true or false
console.log(url.includes('harsh'))




// split :- split on the basis of spaces and other things
console.log(url.split("/"));


