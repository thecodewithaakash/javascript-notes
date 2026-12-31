
- JavaScript is:
    - Single-threaded.
    - Synchronous and blocking by default.
    - Asynchronous and non-blocking, supporting concurrent programming.

- Therefore, JavaScript is a single-threaded, concurrent programming language.

- synchronous execution means top to bottom execution or line by line code execution

- JavaScript was traditionally considered an interpreted language, but modern JavaScript engines use JIT (Just-In-Time) compilation.

- They initially interpret or execute code quickly, then compile frequently executed (HOT) code paths into optimized machine code to improve performance.

- Therefore, modern JavaScript engines use a hybrid approach combining interpretation and compilation.

- JavaScript is single-threaded, but asynchronous tasks are handled by the runtime environment (Browser or Node.js), not directly by the JavaScript engine.

- JavaScript code cannot execute on its own; it requires a JavaScript engine, such as V8 (written in C++), to parse, compile, and execute the code.

- A JavaScript engine acts like a translator, converting JavaScript code (high-level instructions) into machine code that the computer can execute.

- Ignition is the interpreter in Google's V8 JavaScript engine. It converts JavaScript code into bytecode and executes that bytecode.

- Ignition: Interprets and executes bytecode.
- TurboFan: Optimizes frequently executed (hot) code by compiling it into machine code.

```js
JavaScript Code
      ↓
    Ignition
   (Bytecode)
      ↓
 Executes Bytecode
      ↓
  Hot Code Detected
      ↓
    TurboFan
      ↓
Optimized Machine Code
```

- A closure is not destroyed when its outer function finishes executing because the inner function still maintains a reference to its outer function's lexical environment through the scope chain.

### Hoisting ≈ Creation Phase ≈ Memory Allocation Phase
In JavaScript, Hoisting is a mechanism where variable and function declarations are processed before code execution, making them accessible according to their declaration type.

- var: Hoisted and initialized with undefined.
- let and const: Hoisted but remain in the Temporal Dead Zone (TDZ) until initialized.
- Function declarations: Hoisted with their complete function definition.

Remember: Hoisting doesn't physically move code to the top; it's a result of how JavaScript creates its execution context.

- Hoisting is JavaScript's behavior during the creation phase of an Execution Context, where declarations are registered in memory before code execution begins.

- During the Creation Phase of an Execution Context, JavaScript determines the value of this based on the execution context and how the function is called (depending on the function type and mode).

- Call Stack is a JavaScript mechanism that keeps track of function execution contexts (ECs). It follows the LIFO (Last In, First Out) principle.

### understanding Temporal dead zone ? 

- Temporal Dead Zone (TDZ) is the period between entering a variable's scope and its initialization, during which accessing a let or const variable results in a ReferenceError.

```js
console.log(a); // ReferenceError (TDZ)
let a = 10;
console.log(a); // 10
```

- let and const are hoisted but remain uninitialized.
- TDZ starts when the scope is entered and ends when the variable is initialized.
- var does not have a TDZ because it is initialized with undefined during the creation phase.

### Understanding Scope 

- scope is a region of code where a variable is accessible.

- var is function-scoped (or globally scoped when declared outside a function), whereas let and const are block-scoped (including inside function blocks); however, a function body is also a block, but let and const follow block scope while var follows function scope.

1. Global Scope
2. Function Scope
3. Block Scope
4. Module Scope
5. Lexical Scope (Scope Chain)

- Lexical scope in JavaScript means that the accessibility of variables is determined by where they are declared in the source code, not where a function is called.

- Scope chain flows from inward to upward/outward (current scope → parent scope → global scope).

- If the variable is not found anywhere in the scope chain, JavaScript throws a ReferenceError.

- "Closures are possible because of lexical scoping: an inner function retains access to its outer function's variables even after the outer function has finished executing."