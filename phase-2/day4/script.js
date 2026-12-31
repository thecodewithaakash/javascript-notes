// function greet(name = "Aakash") { // parameters, default value of param name is "Aakash "
//   console.log("Good morning " + name);
// }

// - In functions, parameters are the **receivers** (placeholders inside the function), while arguments are the **senders** (actual values passed during the call).
// - functions is also a block of code.

// function greet(name) { // parameters, default value of param name is "Aakash"
//   console.log("Good morning " + name);
// }

// greet("radha"); // arguments
// greet(); // Good morning undefined

// function greet(user,age){
//     console.log('Good morning...',user);

//     if(age >= 18){
//         console.log('You are welcome in party');
//     }else{
//         console.log('Not allowed');
//     }
// }

// greet('Aakash',18)
// greet('radha',17)

// function declarations ~ you can call before initialization
// greet('Aakash');

// function greet(name) {
//   console.log("Hello, " + name);
// }

// greet("Aman"); // Hello, Aman
// greet("Priya"); // Hello, Priya

// function expressions ~ ReferenceError: Cannot access 'greet2' before initialization

// greet2()

// const greet2 = function (name) {
//   console.log("Hello, " + name);
// };

// greet2("Aman");

// accepting multiple parameters
// function sum(a,b,c){
//     return a + b + c;
// }

// console.log(sum(10,20,30));

// const greet = name => console.log('Good Morning',name)
// greet('Aakash')

// IIFE
// (function () {
//   console.log("I run immediately!");
// })();

// (() => console.log('IIFE'))()

// if(true){
//     let a = 10; // block
//     const b = 20; // block
//     var c = 30; // function scoped
//     console.log(a,b,c);
// }

// console.log(c);

// const greet = name => console.log("Good Morning", name);
// greet('Aakash');

function scope() {
  var a = 10; // function-scoped → accessible anywhere inside scope()
  let x = 100; // block-scoped → here the block is the function

  if (true) {
    let b = 20; // block-scoped → only inside this if-block
    const c = 30; // block-scoped → only inside this if-block
    var y = 500; // function-scoped → survives outside the if-block
    console.log(b, c, x); // ✅ works → b & c exist in if-block, x exists in function
  }

  // console.log(b, c); // ❌ ReferenceError → b & c die after if-block ends
  console.log(x, y); // ✅ works → x lives in function block, y survives due to var
}

// scope();

// console.log(x); // ❌ ReferenceError → x dies after function ends
// console.log(y); // ❌ ReferenceError → y also dies after function ends

// function aaa(){
//   console.log('hello');
// }

// console.log(aaa()); // console output + undefined

// - unintentional return, when we return nothing then we got - Undefined
// - intentional return - null

// console.log(typeof null); // object, it is a JS bug
// console.log(typeof undefined); // undefined

/* 
### All Falsy values:
  - false
  - 0
  - -0
  - 0n
  - ""
  - null
  - undefined
  - NaN
  - document.all()

*/

function permission(gen) {
  if (gen === "F") {
    return "Welcome to Women's party";
  }
  return "welcome to men's party";
}

// console.log(permission('F'));

function add(a, b) {
  console.log("Hello mom!");
  return "hello";

  // Unreachable code detected --> `return` immediately exits the function — code after it doesn't run.
  var c = a + b;
  return c;
}

// console.log(add());

// function declaration
function a() {
  return 10;
}

// anonymous function +  function expression
var b = function () {
  return 20;
};

// ### arrow functions
// - Arrow functions without {} → automatically return the expression.
// - Arrow functions with {} → must use return explicitly.

var c = () => {
  return 30;
};

// var d = () => return 40; // Implicit return (no `return` keyword needed)

// Explicit return (with curly braces)
// var d = () => {return 40};

// var d = () => 40 // implicit return(automatic return)

// console.log(a());
// console.log(b());
// console.log(c());
// console.log(d());

// ### impure functions
let total = 0;
function addToTotal(n) {
  total += n; // side effect — changes outer variable
  return total;
}

// console.log(addToTotal(10));
// console.log(addToTotal(10));

// ### pure function
function square(a) {
  var b = 10;
  b++;
  return a * a;
}

// console.log(square(5));
// console.log(square(5));

function abc(a, b) {
  console.log(a, b);
}

// abc(10, 20, 30); // if extra arguments but no params to receive arguments then it will be ignored.
// // Missing arguments → undefined fills in
// abc(10); // logs: 10 undefined
// abc(); // logs: undefined undefined

// function greet(name = "Guest",age = 21) {
//   console.log("Hello, " + name + " your age is " + age);
// }

// greet("Aman"); // Hello, Aman
// greet(undefined,20); // Hello, Guest

var sq = (a) => a * a;
// console.log(sq(5));

// this is callback function
function greet() {
  console.log("Good morning!");
  return 50;
}

function main(fn) {
  // Case 1: passing function body (reference)
  // fn(); // you call it inside main
  // Case 2: passing function output/result
  // no need to call fn inside main, because you already executed it before passing,
  // but if something return from callback function then we have to  console it but no need when nothing return otherwise we will get "undefined".
  // console.log(fn);
}

// Passing function body (reference)
// main(greet);   // main receives greet, can call fn()

// Passing function output (result)
// main(greet()); // greet runs immediately, returns undefined, so main gets undefined

// - main(greet) → you’re passing the function itself; main can decide when/how to call it.
// - main(greet()) → you’re passing the result of calling greet; since greet only logs and returns undefined, main just receives undefined.
// - If you want main to execute the function, pass the function reference (main(greet)), not its result.

// ### understanding callback function
// function footpath(f = 10) {
//   console.log("I am Footpath and width is ", f);
// }

// function mainRoad(wid, cb) {
//   console.log("This is main road,total width of road is", wid);
//   // cb(wid / 10);
//   cb()
// }

// mainRoad(80, footpath)

// function print(){
//   console.log('i am print');
// }

// setInterval(print,1000)

function parent() {
  console.log("I am parent...");

  function child() {
    console.log("I am child...");
    return 50;
  }
  return child;
}

// const ans = parent();
// const res = ans();
// console.log(res);

// const res = parent()();
// console.log(res);

// console.log(parent()());

function dada() {
  console.log("I am dada ji");

  function papa() {
    console.log("I am papa ji");

    function child() {
      console.log("I am child");
    }

    return child;
  }

  return papa;
}

// dada()()()

