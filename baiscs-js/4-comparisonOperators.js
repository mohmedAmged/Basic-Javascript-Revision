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