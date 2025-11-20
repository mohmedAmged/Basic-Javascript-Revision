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