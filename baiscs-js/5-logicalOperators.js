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