/* 
### what we learned in previous -> Phase 1:
- what and why Js
- console -> log,warn,error,info,table
- variables -> var, let, const
- data types -> primitive and non-primitive 
- operators -> arithmetic, assignment, comparison, logical
- if else statement
- switch case statement
- falsy and truthy values
- alerts, prompts and confirms
- useful strings and number methods
- is a string array ?
*/

/* 
### what will learned today:
- loops
-  

*/

// ### Synchronous flow of code
// console.log("if ke pehle");
// if(10 > 5){
//     console.log("If is running");
// }
// console.log("If ke baad me");

// ### loops

// 1. While loop

// let count = 0;
// while(count < 10){
//     console.log("count -->",count);
//     count++;
// }

// let count = 1;
// while(count <= 10){
//     console.log("count -->",count);
//     count++;
// }

// - reverse while loop
// let count = 10;
// while(count > 0){
//     console.log("count -->",count);
//     count--;
// }

// 2. for loop
// for(let i = 0; i < 10; i++){
//     console.log("i -->",i);
// }

// for(let i = 1; i <= 10; i++){
//     console.log("i -->",i);
// }

// - reverse for loop
// for(let i = 10; i > 0; i--){
//     console.log("i -->",i);
// }

// for(let i = 10; i >= 0; i--){
//     console.log("i -->",i);
// }

// 3. do while loop

// let count = 0;
// do{
// expression
//     console.log("count -->",count);
//     count++;
// }while(count < 10); // condition

// let count = 1;
// do{
//     console.log('count -->',count)
//     count = count + 1;
// }while(count <= 10)

// - Infinite loop happens when we forget to increment/decrement the loop variable.
// - Infinite loop blocks execution because JavaScript runs on a single thread.
// - Loops run in synchronous flow, not async — they block until finished.

// Infinite & uncontrolled loop

// while(10 > 5){
//     console.log("Hello");
// }

// infinite loop
// var a = 0;
// while(a < 10){
//     console.log('hello');
// }

// finite loop
// while(a < 10){
//     console.log('hello');
//     a++;
// }

// - web API provided by browser like alert,confirm,prompt,location,DOM,Storage(local/session)
// - Timer: setTimeout & setInterval
// - console,History API
// - promise, Fetch API

// var is function-scoped; if declared globally, it attaches to window.
// console.log(a); // undefined
// console.log(window.a); // undefined

// var a = 10;
// console.log(window.a); // 10
// console.log(a); // 10

// ### block scope

// {
//     let a = 10
//     const b = 20
//     var c = 30
// }

// console.log(c);

// ### function scope

// function abc() {
//   var a = 10;   // "var" → function-scoped (lives only inside this function)
//   let b = 20;   // "let" → block-scoped (function is also a block, so only inside)
//   const c = 30; // "const" → block-scoped (same as let, only inside function)

//   console.log(a); // ✅ works → a is accessible inside the function
// }

// // Outside the function:
// console.log(a); // ❌ ReferenceError → "var" is function-scoped, not global
// console.log(b); // ❌ ReferenceError → "let" is block-scoped, not accessible here
// console.log(c); // ❌ ReferenceError → "const" is block-scoped, not accessible here

// let & const --> hoisted but TDZ: Temporal Dead zone: error because accessing befor it's initialization

// - strings is a basically set of charaters
// var num = 10;
// var a = "Aakash";
// console.log(num + a); // string concatenation

// ### quote
// - Backticks (template literals) support multi‑line strings directly, unlike single or double quotes which need \n.
// - JSON requires double quotes for keys and string values; single quotes are invalid.
// - Single quotes can be used inside double quotes, and vice versa; template literals allow both without escaping.
// - Template literals also support string interpolation with ${variable}.
// - Single & double quotes are plain strings; backticks add extra power (multi‑line + interpolation).
// - Style guides differ: some prefer single quotes in JS, but double quotes are mandatory in JSON.

// console.log("single quote inside double quote - ` `");
// console.log('double quote inside singel quote - " "');

// let a = 10;
// console.log(`backtick ~ template literals --> ${a}`);
// console.log(`${10 + 20}`); // template literals

// let name = "Aakash";
// let age = 21;
// let gender = "male";

// console.log(`my self
//     ${name},my age is ${age} and he is a ${gender}`);

// console.log("Aakash saha");

// -  Primitive data types (string, number, boolean, null, undefined, symbol, bigint) are immutable & non‑reference;
// -  non‑primitive (objects, arrays, functions) are mutable & reference types.
// - **Primitives** → value‑based, immutable.
// - **Non‑primitives** → stored by reference, mutable.
// - *Primitives = immutable values; Non‑primitives = mutable references.*

// ### useful string methods
let s = "Hello, World!";

// console.log(s.length); // 13,starts from 1
// console.log(s.toUpperCase()); // "HELLO, WORLD!"
// console.log(s.toLowerCase()); // "hello, world!"
// console.log(s.indexOf("World")); // 7  (position of "World") ~ starts from 0
// console.log(s.includes("Hello")); // true
// console.log(s.slice(0, 5)); // "Hello"
// console.log(s.substring(7, 12)); // "World"
// console.log(s.replace("World", "JS")); // "Hello, JS!"
// console.log(s.split(", ")); // ["Hello", "World!"]
// console.log("   hi   ".trim()); // "hi"
// console.log("abc".repeat(3)); // "abcabcabc"
// console.log(s.startsWith("Hello")); // true
// console.log(s.endsWith("!")); // true
// console.log(s.charAt(0)); // "H"
// console.log(s[0]); // "H" (also works)

// console.log(s.slice(1,-5));
// console.log(s.substring(-5)); // negatives → treated as 0, so start = 0; end omitted → extracts entire string.
// console.log(s.split('o'));
// console.log("abc".repeat(3));     // "abcabcabc" → repeats string 3 times

/* 
### what we completed:
- intro & history of JS ? 
- what is Js ? why need it ?
- console & their types
- datatypes : primitive & non-primitive
- web api intro + alert,prompt,confirm
- strings & strings method
- operators
- conditionals - if else,switch
- loops - for,while,do while
- break & continue
*/

// ### break & continue

// var a = 1;
// while (a <= 10) {
//   //   if (a >= 5) {
//   //     break;
//   //   }
//   //   console.log(a);
//   //   a++;

//   //   console.log(a);
//   //   if (a >= 5) {
//   //     break;
//   //   }
//   //   a++;

//   //  console.log(a);
//   //   if (a === 5) {
//   //     break;
//   //   }
//   //   a++;

//   //   if (a === 5) {
//   //     // break;
//   //     continue; // // skips rest of loop body
//   //   }
//   //   console.log(a);
//   //   a++;

//   // ### correct way to use "continue"
//   if (a === 5) {
//    a++;        // increment first
//     continue;   // then skip rest
//   }
//   console.log(a);
//   a++;
// }

// for (let i = 1; i <= 10; i++) {
//   // console.log(i);
//   // if(i == 5){
//   //     break;
//   // }

//   // ### understanding continue
//   if (i == 5) {
//     continue;
//   }

//   // console.log(i); // 1 2 3 4 6 7 8 9 10 - 5 skips

//    if (i == 7) {
//     continue;
//   }
//   console.log(i); // 1 2 3 4 6  8 9 10 - 5 & 7 will be skipped
// }

// print even number
// for (let i = 1; i <= 10; i++) {
//   if(i % 2 !== 0){
//     continue; // skips which is not even number  --> 1,3,5,7,9
//   }
//   console.log(i);
// }

// print odd number
// for (let i = 1; i <= 10; i++) {
//   if(i % 2 === 0){
//     continue; // print odd number but skips which is even number --> 2,4,6,10
//   }
//   console.log(i);
// }

// ###  strings are immutable, it does not mutate original string
// let a = 'Aakash saha';
// let b = a.toUpperCase();
// let b = a.replace('Aakash','kalpna')
// console.log(a,b);

// function - accessible,reusable,systematic(easy to maintain)

// - function is a block of code which accessible,reusable,systematic(easy to maintain).
function greet(name="Aakash saha"){ // default value of params
  return "Good morning " + name;
}

console.log(greet());
console.log(greet('kalpna'));


