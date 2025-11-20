// this will not work in browser environments
//collect user input in backend environment like node.js:  
// install npm
// install prompt-sync
// 'node .\script.js' in terminal to run code in terminal
const prompt = require("prompt-sync")();
const name = prompt("What is your name? ");
console.log(name);