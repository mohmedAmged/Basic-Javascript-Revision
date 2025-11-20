// data types in JavaScript

//1- string "" , '' , `` 
// anything sourrounded by single, double quotes or backticks

//2- boolean - true or false

//3- number - integers and floating point numbers

//4- undefined - value is a condition where an experission doesnt have a correct value, and it syntaxically correct

//5- null - is used when you set something as nothing

        // difference between undefined and null:-
            // undefined is when a variable has been declared but not assigned a value yet it  will later be assigned a value
            // null is an assignment value that represents no value

// 6- NaN - stands for Not a Number, it is a special value that indicates that a value is not a valid number
///////////////////////////////////////////////////////////////////////////////

// variables in JavaScript:-
// variables are containers for storing data values
// there are 3 ways to declare a variable in JavaScript:-
    // 1- var is a (function scoped) and can be re-declared and re-assigned and hoisted
    var namee = "John";
    namee = "Doe"; // re-assigning value

    // 2- let is a (block scoped) and can be re-assigned but cannot be re-declared and hoisted it allaws you to decleare variables that can be change later 
    let age = 25;
    age = 26; // re-assigning value

    // 3- const is a (block scoped) and cannot be re-assigned or re-declared and hoisted it is used to declare variables that will not change
    const pi = 3.14;
    // pi = 3.14159; // this will throw an error because const cannot be re-assigned

    //>> difference between var, let and const:-
        // var is function scoped can accessed outside the block it is declared in anywhere in the function and if it not in a function can access anywhere in the program, can be re-declared and re-assigned
        function varExample() {
            //console.log(x); // undefined not throw error due to hoisting 
            var x = 10;
            //console.log(x); // 10
        }
        //   function varExample() {
        //     var x;
        //     //console.log(x);  
        //     var x = 10;
        //     //console.log(x);
        // }

        // let is block scoped can only be accessed within the block it is declared in, can be re-assigned but cannot be re-declared
        function letExample() {
            //console.log(x); // throw error due to temporal dead zone
            let x = 10;
            //console.log(x); 
        }
        // const is block scoped can only be accessed within the block it is declared in, cannot be re-assigned or re-declared
///////////////////////////////////////////////////////////////////////////////
// Arthmetic Operators & type coercion in JavaScript:-
// Arthmetic Operators:-
//  + ,
//  - ,
//  * ,
// **, exponentiation 
//  / ,
//  % , modulus
//  ++ ,
//  --
const d = 8;
const e = "3";
const w = "3px";
const u = "44.5px";
const r = "hello";
//console.log(d + e); // "83" string concatenation due to type coercion (not same type)
//console.log(e + d); // "38" string concatenation due to type coercion
const f = 4;
const g = true; // boolean true is coerced to 1
const h = false; // boolean false is coerced to 0
//console.log(f + h); // 4 number addition due to type coercion
//console.log(f + g); // 5 number addition due to type coercion
//console.log(f * e); // 12 number multiplication due to type coercion
//console.log(d / e); // 2.6666666666666665 number division due to type coercion

// so in JavaScript when you perform operations with different data types, JavaScript will automatically convert one type to another to make the operation possible, this is called type coercion and this happens if not + operator is used cause + operator is also used for string concatenation.

//console.log(r - 8); // NaN (Not a Number) because "hello" cannot be coerced to a number
//console.log(Number(e) + d); // 11 using Number() function to explicitly convert string to number
//console.log(parseInt(w) + d); // 11 using parseInt() function to extract number from string and convert to number
//console.log(parseFloat(u) + d); // 52.5 using parseFloat() function to extract floating point number from string and convert to number
//console.log(String(d)); // "8" using String() function to explicitly convert number to string
//console.log(d.toString()); // "8" using toString() method to explicitly convert number to string
//console.log(d + ""); // "8" using concatenation with empty string to explicitly convert number to string
////////////////////////////////////////////////////////////////////////////////
// Comparison Operators in JavaScript:-
//  == , equal to (loose equality, performs type coercion)
//  === , equal value and equal type (strict equality, no type coercion)
//  != , not equal to (loose inequality, performs type coercion)
//  !== , not equal value or not equal type (strict inequality, no type coercion)
//  > , greater than
//  < , less than
//  >= , greater than or equal to
//  <= , less than or equal to
//console.log(5 == "5"); // true (loose equality with type coercion)
//console.log(true == 1); // true (loose equality with type coercion)
//console.log(null == undefined); // true (loose equality with type coercion)
//console.log(undefined == false); // false (loose equality with type coercion)
//console.log(undefined == true); // false (loose equality with type coercion) why? because undefined is only loosely equal to null and nothing else
//console.log(null == false); // false (loose equality with type coercion) why? because null is only loosely equal to undefined and nothing else
//console.log(null == true); // false (loose equality with type coercion)
//console.log("" == 0); // true (loose equality with type coercion) why? because empty string is coerced to 0
//console.log("" == []); // true (loose equality with type coercion) why? because empty string is coerced to 0 and empty array is also coerced to 0
//console.log("1,2" == [1,2]); // true (loose equality with type coercion) why? because "1,2" is coerced to "1,2" and [1,2] is coerced to "1,2"
//console.log(5 === "5"); // false (strict equality without type coercion)
//console.log(undefined === null); // false (strict equality without type coercion) why? because they are of different types
//console.log(NaN === NaN); // false (strict equality without type coercion) why? because NaN is not equal to anything, including itself
//console.log(NaN == NaN); // false (loose equality without type coercion) why? because NaN is not equal to anything, including itself
//console.log("2" < 3); // true (string "2" is coerced to number 2)
//console.log("12" > "2"); // false (string comparison based on lexicographical order) what lexicographical order means? it means that the comparison is done based on the Unicode values of the characters in the strings, so "1" has a lower Unicode value than "2", hence "12" is considered less than "2"
//console.log("apple" < "banana"); // true (string comparison based on lexicographical order)
//console.log("apple" > "Apple"); // true (string comparison based on lexicographical order) why? because lowercase letters have higher Unicode values than uppercase letters why? because in Unicode, lowercase letters are assigned higher code points than their uppercase counterparts. For example, the Unicode value for 'a' is 97, while for 'A' it is 65. Therefore, when comparing strings, 'apple' is considered greater than 'Apple' due to the higher Unicode values of its characters.

////////////////////////////////////////////////////////////////////////////////
// Logical Operators in JavaScript:-
//  && , logical AND
//  || , logical OR
//  ! , logical NOT
//console.log(true && false); // false why? because both operands need to be true for the result to be true
//console.log(true || false); // true why? because at least one operand needs to be true for the result to be true
//console.log(!(true || false)) ; // false
//console.log("hello" || true); // "hello" why? because "hello" is a truthy value so it is returned
// what truthy means? truthy values are values that are considered true when evaluated in a boolean context. In JavaScript, all values are truthy unless they are defined as falsy. The falsy values in JavaScript are: false, 0, -0, 0n (BigInt zero), "", null, undefined, and NaN. All other values, including non-empty strings, non-zero numbers, objects, and arrays, are considered truthy.
//console.log(0 || "world"); // "world" why? because 0 is a falsy value so the other operand is returned
//console.log(null && "hello"); // null
// why and null is falsy should not returned null? because in logical AND (&&) operator, if the first operand is falsy, it returns the first operand without evaluating the second operand.
//console.log("hello" && "world"); // "world"
// why? because in logical AND (&&) operator, if the first operand is truthy, it evaluates and returns the second operand.
//console.log(false && 'hello'); // false
//console.log(false || 'hello'); // 'hello'
//console.log(Boolean('hello') && Boolean(2)); // true why? because both 'hello' and 2 are truthy values so the result is true

//////////////////////////////////////////////////////////////////////////////
// Conditional Statements in JavaScript:-
// if , else if , else 
    // we may not use { } braces if there is only one statement to be executed
    // if(true)
        //console.log('hello');
    // else if(false)
        //console.log('hi');
    // else
        //console.log('hey');
// ternary operator (conditional operator) :-
    // syntax: condition ? expression1 : expression2
    const num = 2 < 3 ? "two is less than three" : "two is not less than three";
    //console.log(num); // "two is less than three"
//////////////////////////////////////////////////////////////////////////////
// switch statement in JavaScript:-
// syntax: switch(expression) { case value1: // code to be executed break; case value2: // code to be executed break; default: // code to be executed if none of the cases match }
// uses:
// 1- when we have multiple conditions to check
// 2- when we want to execute different code blocks based on different values of a variable
    const fruit = "apple";
    switch(fruit) {
        case "banana":
            //console.log("Banana is yellow");
            break;  
        case "apple":
            //console.log("Apple is red");
            break;
        case "orange":
            //console.log("Orange is orange");
            break;
        default:
            //console.log("Unknown fruit");
    }
    // output: "Apple is red"
    // break statement is used to exit the switch statement once a case is matched, if break is not used, the code will continue to execute the next cases until a break is encountered or the switch statement ends (this is called fall-through)
//////////////////////////////////////////////////////////////////////////////
// Arrays in JavaScript:-
// Arrays are used to store multiple values in a single variable
// Arrays are zero-indexed, meaning the first element is at index 0
// mutable - can be changed after creation what mutable means? mutable means that the contents of the array can be changed, such as adding, removing, or modifying elements
const arr = [1, 2, 3, true];
const arr2 = new Array(5) // creates an array with 5 empty slots what slots? slots are empty spaces in the array that can be filled with values later
//console.log(arr2); // [ <5 empty items> ]
//console.log(arr2[1]); // undefined accessing an empty slot returns undefined
const arr3 = Array.from("hello"); // creates an array from a string
//console.log(arr3); // [ 'h', 'e', 'l', 'l', 'o' ]
arr3[arr3.length + 6] = "world"; // adding an element at an index greater than the current length creates empty slots in between
arr3.push("!"); // adding an element at the end of the array
//log(arr3); // [ 'h', 'e', 'l', 'l', 'o', <6 empty items>, 'world', '!' ]
arr3.pop(); // removes the last element of the array 
//console.log(arr3); // [ 'h', 'e', 'l', 'l', 'o', <6 empty items>, 'world' ]
arr3.shift(); // removes the first element of the array
arr3.unshift("h"); // adds an element at the beginning of the array
//console.log(arr3); // [ 'h', 'e', 'l', 'l', 'o', <6 empty items>, 'world' ]
const arr4 = Array.of(1, 2, 3, 4); // creates an array from a list of values
//console.log(arr4);// [ 1, 2, 3, 4 ]

const arr5 = [ 'h', 'e', 'l', 'l', 'o' ];
//console.log(arr5.indexOf('l')); // 2 returns the first index of the element
//console.log(arr5.lastIndexOf('l')); // 3 returns the last index of the element
//console.log(arr5.includes('e')); // true checks if the element is present in the array
const arr6 = arr4.concat(arr5); // concatenates two arrays
//console.log(arr6); // [ 1, 2, 3, 4, 'h', 'e', 'l', 'l', 'o' ]
const str = arr5.join('-'); // joins the array elements into a string with a separator
//console.log(str); // "h-e-l-l-o"
const arr7 = arr4.slice(1, 3); // creates a new array from a portion of the original array (from index 1 to index 3, not including index 3)
//console.log(arr4); // [ 1, 2, 3, 4 ] original array remains unchanged
//console.log(arr7); // [ 2, 3 ]

const arr8 = arr.splice(1, 2, 'a', 'b'); // removes 2 elements from index 1 and adds 'a' and 'b' at index 1
//console.log(arr); // [ 1, 'a', 'b', true ]
//console.log(arr8); // [ 2, 3 ] returns the removed elements
//////////////////////////////////////////////////////////////////////////////
// array destructuring and spread in JavaScript:-
//destructuring:
// array destructuring allows us to unpack values from arrays into distinct variables
const [x , y] = [10, 20];
//console.log(x,y); // 10 20  
const [c, ...z] = [1, 2, 3, 4];
//console.log(c, z); // 1 [ 2, 3, 4 ] spread operator (...) collects the remaining elements into an array
// spread operator:
// the spread operator (...) allows an iterable such as an array to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected
const xx = [1, 2, 3];
const yy = [6,7,8, ...xx]
yy.push('hello')
//console.log(xx, yy); // [ 1, 2, 3 ] [ 6, 7, 8, 1, 2, 3, 'hello' ]
//////////////////////////////////////////////////////////////////////////////
//while do loop in JavaScript:-
// while loop syntax: while(condition) { // code to be executed }
while(true){
    //console.log("This will run forever unless we break the loop");
    break; // breaking the loop to prevent infinite loop
}
do{
    //console.log("This will run at least once");
    break;
}while(false);
// do while loop syntax: do { // code to be executed } while(condition);
// the do while loop will always execute the code block at least once before checking the condition
//////////////////////////////////////////////////////////////////////////////
// for loop in JavaScript:-
// for loop syntax: for(initialization; condition; increment/decrement) { // code to be executed }
for(let i = 0; i < 5; i++){
    //console.log(i); // prints numbers from 0 to 4
}
// we cant use const in for loop because const variables cannot be re-assigned and in for loop the initialization variable is re-assigned in each iteration
const unArr = [ 5,6,7,8,9];
//for (let [index, value] of unArr.entries){
    //console.log(index, value); // prints index and value of each element in the array 
//}
////////////////////////////////////////////////////////////////////////////// 
// object in JavaScript:-
// json is a (javascript opject notation)
// obj have properties associated with values
const obj = {
    name: "John",
    age: 30,
    isStudent: false,
    address: {
        street: "123 Main St",
        city: "New York",
        country: "USA"
    },
    hobbies: ["reading", "swimming", "coding"],
    greet: function() {
        //console.log("Hello, my name is " + this.name);
    }
};
//console.log(obj.name); // John
//console.log(obj.address.city); // New York
//console.log(Object.keys(obj)); // [ 'name', 'age', 'isStudent', 'address', 'hobbies', 'greet' ]
//console.log(Object.values(obj)); // [ 'John', 30, false, { street: '123 Main St', city: 'New York', country: 'USA' }, [ 'reading', 'swimming', 'coding' ], [Function: greet] ]
 for (let key in obj) {
    //console.log(key, obj[key]); // prints key and value of each property in the object
}
const objj = {
    name: "alice",
    age: 32,
    carrer: {}
}
const obj2 ={
    hairColor: "brown",
    arr: [1,2,3],
    name: "tim"
}
const obj3 = {...objj , ...obj2}
//console.log(obj2 , obj3); 
// { hairColor: 'brown', arr: [ 1, 2, 3 ], name: 'tim' } 
// { name: 'tim', age: 32, carrer: {}, hairColor: 'brown', arr: [ 1, 2, 3 ] }
// why name in obj3 is tim not alice ?
// because the spread operator overwrites the previous value of the property if it exists in both objects
// so we can say that 2nd object properties will overwrite the first object properties if they have the same key
//console.log(objj, obj3); 
// { name: 'alice', age: 32, carrer: {} } 
// { name: 'tim', age: 32, carrer: {}, hairColor: 'brown', arr: [ 1, 2, 3 ] }
obj2.hairColor = "black"
//console.log(obj2, obj3); 
// { hairColor: 'black', arr: [ 1, 2, 3 ], name: 'tim' } 
// { name: 'tim', age: 32, carrer: {}, hairColor: 'brown', arr: [ 1, 2, 3 ] }
// why obj3 .hairColor is still brown ?
// because the spread operator creates a shallow copy of the objects so any changes in the original object will not affect the copied object
// but if we change the value of a property that is an object or array in the original object it will affect the copied object because they share the same reference in memory

// what is primitive values? 
// primitive values are immutable (cannot be changed) and are stored directly in the variable's memory space
// examples of primitive values: string, number, boolean, null, undefined, symbol
// what is reference values?
// reference values are mutable (can be changed) and are stored as a reference to the memory location where the value is stored
// examples of reference values: object, array, function

// shallow copy vs deep copy:-
// shallow copy: creates a new object but copies the references of the nested objects or arrays
// deep copy:- creates a new object and recursively copies all the nested objects or arrays
////////////////////////////////////////////////////////////////////////////////
// sets in javascript:-
// what is set ? 
// a set is a collection of unique values
// when i use set ? 
// when you want to store unique values of any type, whether primitive values or object references

const mySet = new Set([1,2,3,4,5]);
//console.log(mySet); // Set { 1, 2, 3, 4, 5 }
mySet.add(6);
//console.log(mySet); // Set { 1, 2, 3, 4, 5, 6 }
mySet.delete(3); 
 //console.log(mySet); // Set { 1, 2, 4, 5, 6 }
mySet.has(1);
//console.log(mySet); // set { 1, 2, 4, 5, 6 }
mySet.clear()
//console.log(mySet); // {}



























