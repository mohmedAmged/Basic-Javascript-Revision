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