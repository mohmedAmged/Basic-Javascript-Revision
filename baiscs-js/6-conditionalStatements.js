// Conditional Statements in JavaScript:-
// if , else if , else 
    // we may not use { } braces if there is only one statement to be executed
     if(true)
        console.log('hello');
     else if(false)
        console.log('hi');
     else
        console.log('hey');
// ternary operator (conditional operator) :-
    // syntax: condition ? expression1 : expression2
    const num = 2 < 3 ? "two is less than three" : "two is not less than three";
    console.log(num); // "two is less than three"