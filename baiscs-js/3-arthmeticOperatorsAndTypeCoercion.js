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