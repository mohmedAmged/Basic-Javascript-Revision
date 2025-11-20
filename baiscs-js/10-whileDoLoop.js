//while do loop in JavaScript:-
// while loop syntax: while(condition) { // code to be executed }
while(true){
    console.log("This will run forever unless we break the loop");
    break; // breaking the loop to prevent infinite loop
}
do{
    console.log("This will run at least once");
    break;
}while(false);
// do while loop syntax: do { // code to be executed } while(condition);
// the do while loop will always execute the code block at least once before checking the condition