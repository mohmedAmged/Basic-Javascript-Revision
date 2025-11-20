// switch statement in JavaScript:-
// syntax: switch(expression) { case value1: // code to be executed break; case value2: // code to be executed break; default: // code to be executed if none of the cases match }
// uses:
// 1- when we have multiple conditions to check
// 2- when we want to execute different code blocks based on different values of a variable
    const fruit = "apple";
    switch(fruit) {
        case "banana":
            console.log("Banana is yellow");
            break;  
        case "apple":
            console.log("Apple is red");
            break;
        case "orange":
            console.log("Orange is orange");
            break;
        default:
            console.log("Unknown fruit");
    }
    // output: "Apple is red"
    // break statement is used to exit the switch statement once a case is matched, if break is not used, the code will continue to execute the next cases until a break is encountered or the switch statement ends (this is called fall-through)