// array destructuring and spread in JavaScript:-
//destructuring:
// array destructuring allows us to unpack values from arrays into distinct variables
const [x , y] = [10, 20];
//console.log(x,y); // 10 20  
const [c, ...z] = [1, 2, 3, 4];
//console.log(c, z); // 1 [ 2, 3, 4 ] spread operator (...) collects the remaining elements into an array
// spread operator:
// the spread operator (...) allows an iterable such as an array to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected
const xx = [1, 2, 3];
const yy = [6,7,8, ...xx]
yy.push('hello')
//console.log(xx, yy); // [ 1, 2, 3 ] [ 6, 7, 8, 1, 2, 3, 'hello' ]