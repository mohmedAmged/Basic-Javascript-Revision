// maps in javascript:-
// what is maps?  
// Maps are a data structure that allows you to store key-value pairs, where both keys and values can be of any type. Unlike objects, maps maintain the insertion order of elements and provide better performance for frequent additions and removals of key-value pairs.

const myMap = new Map();
const numMap = new Map([[1, 'one'], [2, 'two']])
myMap.set(4, "four")
//console.log(myMap); // Map(1) { 4 => 'four' }
myMap.has(1);
//console.log(numMap.has(1)); // true
//console.log(numMap.get(2)); //two
//console.log(numMap.size); //2
numMap.delete(1)
//console.log(numMap); // { 2 => 'two' }
const arr = Array.from(numMap)
//console.log(arr); // [ [ 2, 'two' ] ]









