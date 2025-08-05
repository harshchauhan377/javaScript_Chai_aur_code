// comparision ka result hamesa true or false me aahta h 

// console.log(2 > 1);     //true
// console.log(2 >= 1);    //true
// console.log(2 < 1);     //false
// console.log(2 == 1);    //false
// console.log(2 != 1);    //true


// problem creates when we not compare same data-type , so we should avoid this type of conversion

console.log("2" > 1);  //true
console.log("02" > 1); //true
// in above both cases are returning true as they have converted string to integer and compare 
// it is not a good way of comparision 

console.log(null > 0);    //false
console.log(null == 0);   //false
console.log(null >= 0);   //true  || why???
// comparison converts null to a number,treats it as 0 . thats why null >= 0 is true and null > 0 is false

console.log(undefined == 0); //false
console.log(undefined > 0);  //false
console.log(undefined < 0);  //false

// === triple equal (Check values and datatypes)

// console.log("2" === 2); //false