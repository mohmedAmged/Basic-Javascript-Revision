// functions in Javascript
// what is functions ? 
// A function is a block of code designed to perform a particular task.
//function syntax : 
//function functionName(parameters) {block of code}
// regular function :
function hello(name, age=12){
    console.log(name, age);
}

// Expression function:
const hello2 = function(name, age=12){
    console.log(name, age);
}

// Arrow function
const hello3 = (name) =>{
    console.log(name);
}
// IIFE (Immediately Invoked Function Expression)
()=>({

})

// IIFE with arrow function
(()=>({
}))

