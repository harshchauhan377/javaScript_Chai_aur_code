//         Datatypes (diff on basis how they are store and can be access) || (call by value && call by refrence)
//         /     \
//  Primitive    Non Premetive


// **************************  Primitive  ******************************

//  Premitive 7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt ( big values and scientific values)

// 1. they are call by value and their refrence is not give
// 2. we are given a COPY of it and We make changes in it

const score = 100  // integer
const scoreValue = 100.3  // decimal 

const isLoggedIn = false // boolean 
const outsideTemp = null  // null
let userEmail;  // undefind

const id = Symbol('123') // Sysmbol define 
const anotherId = Symbol('123')

console.log(id === anotherId);
// both have same value of symbol but both are NOT EQUAL 


// const bigNumber = 3456543576654356754n  // adding n make it bigInt



// ************************** Non Primitive  ******************************

// Reference (Non primitive) 

//  ###### jinka refrence memeory me direct allocate kara ja sakta h 
//  3 Types : Array, Objects, Functions

// #### JavaScript      Static Type or Dynamic Type  ?


// arrays
const heros = ["shaktiman", "naagraj", "doga"];

// objects 
let myObj = {
    name: "hitesh",
    age: 22,
}


// we are storing function into variable 
const myFunction = function(){
    console.log("Hello world");
}

//  typeof    to find the dataType

// Undefined       -> undefined
// Null            -> object  **
// boolean         -> boolean
// Number          -> number 
// String          -> string
// Symbol          -> symbol
// BigInt          -> bigInt
// Object          -> object
// Function        -> function (function object)
// Array           -> object **

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3




// is java Script STATIC OR DYNAMIC  ? MAQ

// JavaScript is a dynamically typed language. This means that the data type of a variable is determined 
// at runtime, not at compile time. This is in contrast to statically typed languages like
// C, and Java, where the data type of a variable is determined at compile time.

// JavaScript's dynamic typing allows for more flexibility and ease of use, but it can also lead to
// errors if not used carefully.



// ***************************************************************************************

//                           Memeory
//                          /       \
//           Stack( Primitive )      Heap( Non-Primitive)
//                /                             \
//     mean if use stack memeory     in it we get refrence of it                                                                        
//     it mean use copy of var       we make changes on orignal value


//Stack -> we get copy of data 
let myYoutubename = "harshchauhan" 

let anothername = myYoutubename
anothername = "chauhanHarsh"

console.log(myYoutubename)  // orignal value remain same
console.log(anothername)  // copy  of value changed


//Heap -> we get refrence of data
let userOne = {
    email : "user@google.com",
    upi : "user@ybl"
}

let userTwo = userOne

userTwo.email = "harsh@google.com"
console.log(userOne.email)  // orignal value changed
console.log(userTwo.email) // changes in another variable 


