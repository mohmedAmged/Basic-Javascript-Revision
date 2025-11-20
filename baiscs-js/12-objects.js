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