let score = "hitesh"
let scoree = "33"
// console.log(typeof score); // string
// console.log(typeof(score)); // string

let valueInNumberr = Number(scoree) // with the help of Number , string will be converted to number

let valueInNumber = Number(score) // with the help of Number , string will be converted to number
// console.log(typeof valueInNumber);
// console.log(valueInNumber);

// cases :- 

// 1. if string is not a number then it will return NaN
// 2. if string is a number then it will return that number
// 3. if string is a number with decimal then it will return that number with decimal
// 4. if string is a number with negative sign then it will return that number with negative
// 5. if string is a number with decimal and negative sign then it will return that number
// console.log(Number("123.45")); // 123.45
// console.log(Number("123.45.67")); // NaN
// console.log(Number("123.45.67.89")); // NaN

// "33" => 33
// "33abc" => NaN // mean not a number , mean 33abc is converted to number but as NaN
//  true => 1; false => 0
// score = null ; typeof score = number , but output 0 ;
// score = undefined ; typeof score = number , but output NaN ;
// score = "harsh" ; typeof score = number , but output NaN ;

// console.log(Number(null)); // 0
// console.log(Number(undefined)); // NaN
// console.log(Number(true)); // 1
// console.log(Number(false)); // 0
// console.log(Number("33abc")); // NaN


let isLoggedIn1 = "hitesh"
let isLoggedIn2 = 1 

let booleanIsLoggedIn = Boolean(isLoggedIn1)
// console.log(booleanIsLoggedIn); // 1 -> true
// console.log(booleanIsLoggedIn); // " " -> false (empty String)
// console.log(booleanIsLoggedIn); // "hitesh" -> true

// 1 => true; 0 => false
// "" => false
// "hitesh" => true

let someNumber = 33

let stringNumber = String(someNumber)
// console.log(stringNumber); // output -> 33
// console.log(typeof stringNumber); // typeof -> String




// *********************** Operations ***********************

let value = 3
let negValue = -value
// console.log(negValue);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(2/3);
// console.log(2%3);

let str1 = "hello"
let str2 = " hitesh"

let str3 = str1 + str2
// console.log(str3);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");

// console.log( (3 + 4) * 5 % 3);

// console.log(+true); // 1
// console.log(true+); // unexpected error
// console.log(+""); // 0

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
++gameCounter;
console.log(gameCounter);

// link to study
// https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion
