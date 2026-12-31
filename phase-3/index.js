// function loop(){
//     loop()
// }

// loop() // RangeError: Maximum call stack size exceeded

// ### understanding function expression ?
// **Function expression → follows the variable's hoisting rules.**

// greet(); // ❌ TypeError: sayBye is not a function
// var greet = () => {
//     console.log("Hello,mom!");
// }

// greet2() // ReferenceError: Cannot access 'greet2' before initialization
// let greet2 = () => {
//     console.log("Hello,mom!");
// }

// greet3(); // ReferenceError: Cannot access 'greet3' before initialization
// const greet3 = () => {
//     console.log("Hello,mom!");
// }

// - **Rule of thumb:** declarations are hoisted with their *body*; expressions are hoisted only as a *variable*.

// however, a function body is also a block.
// function checkScope(){
//     let a = 10;
//     const b = 20;
//     var c = 30;
// }

// console.log(a); // ReferenceError: a is not defined
// console.log(b); // ReferenceError: b is not defined
// console.log(c); // ReferenceError: c is not defined

// {
//     let x = 10;
//     const y = 20;
//     var z = 30; // var is a function scoped
// }

// console.log(z);
// console.log(x); // ReferenceError: x is not defined

// lexical scope
// function outer(){
//     let name = "Aakash";

//     function inner(){
//         console.log(name);
//     }
//     inner()
// }

// outer();

// let a = 10;
// function outer(){
//     let b = 20;

//     function inner(){
//         let c = 30;
//         console.log(a,b,c)
//     }

//     inner();
// }

// outer();

// function outer(){
//     let count = 0;

//     function inner(){
//         count++;
//         return count
//     }
//     return inner;
// }

// const inc = outer()
// console.log(inc());
// console.log(inc());

// ### best example to understand closure

// function createBankAccount() {
//   let balance = 0; // let suppose it is private, outside we can't access it

//   return {
//     deposit(amount) {
//       balance += amount;
//       return balance;
//     },
//     getBalance() {
//       return balance;
//     },
//   };
// }

// const acc = createBankAccount();
// console.log(acc.deposit(100));
// console.log(acc.getBalance());
// console.log(acc.balance); // undefined — truly private

// ### faction factories

// function multiplier(factor){
//     return function(number){
//         return number * factor;
//     }
// }

// const double = multiplier(2);
// console.log(double(5));
// const triple = multiplier(3);
// console.log(triple(5));

// ### currying

// function add(a) {
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }

// console.log(add(10)(20)(30));

// ### currying sum + recurison

// ### classic closure problem
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 0);
}
