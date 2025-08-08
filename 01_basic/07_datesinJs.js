// Dates ***********************

let myDate = new Date();
/*

console.log(myDate) // Output: 2025-08-07T06:05:06.589Z // not readable

console.log(myDate.toString()); //in readable form 
// Thu Aug 07 2025 11:36:25 GMT+0530 (India Standard Time)

console.log(myDate.toDateString()); // Thu Aug 07 2025

console.log(myDate.toLocaleDateString()) // 07/08/2025 (default format)

console.log(typeof myDate); // objects

*/


//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
      
/*                          ++++++++++++Formats+++++++++++

let myCreatedDate = new Date(2025 , 0 , 23)      // year , Month , Date
console.log(myCreatedDate.toDateString());       // Thu Jan 23 2025 , day in aditional than data 

let myCreatedDate1 = new Date(2025 , 0 , 23 , 5, 3) // year , Month , Date , hour , min 
console.log(myCreatedDate1.toLocaleString()); //      23/1/2025, 5:03:00 am

let myCreatedDate1 = new Date("2025-08-7") // in yyyy-mm-dd format **in this month will start from 1 
console.log(myCreatedDate1.toLocaleString()); //      7/8/2025, 12:00:00 am

let myCreatedDate1 = new Date("08-07-2025") // in mm-dd-yyyy format **in this month will start from 1 
console.log(myCreatedDate1.toLocaleString()); //      7/8/2025, 12:00:00 am

*/
/**/

//                      ++++++++++++++TimeStamp+++++++++++++
/*
let myCreatedDate1 = new Date("08-07-2025")

let myTimeStamp = Date.now();
console.log(myTimeStamp); //  1754549597984   in milliSecond
console.log(myCreatedDate1.getTime()); //     curr date , curr time by getTime()

// by getting this two time we can compare them 
// this will use in web application like user entry in quiz and exit , or we can say hotel Stayin and out 


// miili Second to sec 
console.log( Math.floor( Date.now() / 1000 ) );

*/

//      ++++++++++++++ using Date with fuction with convering to String +++++++++++++
/*

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth()+1);
console.log(newDate.getDay());

*/

//             ++++++++++++++++++++++ Customization ++++++++++++++++++++++++++

let newDate = new Date()

newDate.toLocaleString('default' , {
    weekday: "long"
})



//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++






//*************************************************************************** */
/*                                   NOTES

1. Date object is a built-in object in JavaScript
2. Date object is used to get the current date and time

DataType of Date :- Object

how to use Date as Object ??
--> let date = new Date();

console.log(date)    !! to print Date but not a readable form

console.log(date.toString())  !! print in readable format



*******many more function are there that just make the output readable 

1. toDateString() :- Thu Aug 07 2025
2. toLocaleDateString() :- 07/08/2025 (default format)
3. typeof date :- Object
4. toLocaleString() :- 23/1/2025, 5:03:00 am


*/






// */
//*************************************************************************** */