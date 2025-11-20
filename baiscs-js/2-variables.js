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
        function varExample2() {
            var x;
            //console.log(x);  
            var x = 10;
            //console.log(x);
        }

        // let is block scoped can only be accessed within the block it is declared in, can be re-assigned but cannot be re-declared
        function letExample() {
            //console.log(x); // throw error due to temporal dead zone
            let x = 10;
            //console.log(x); 
        }
        // const is block scoped can only be accessed within the block it is declared in, cannot be re-assigned or re-declared