
- JavaScript is a single-threaded, synchronous programming language by default.

- Execution context is a environment where Js code is evaluate & execute.

markdown

### Phases of Execution Context

1. **Memory Creation Phase (Hoisting Phase)**
   - **`var`:** Hoisted and initialized with `undefined`. It can be accessed before its declaration, but its value will be `undefined`.
   - **Function Declaration:** Fully hoisted, including its function definition. It can be called before its declaration in the code.
   - **`let` and `const`:** Hoisted but remain in the **Temporal Dead Zone (TDZ)** until their declaration is executed. Accessing them before initialization results in a `ReferenceError`.

2. **Code Execution Phase**
   - JavaScript executes the code line by line.
   - Variables are assigned their values during execution.
   - Function calls create their own execution contexts.
   - Expressions are evaluated, and operations are performed.