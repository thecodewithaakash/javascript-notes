
### let and const inside function
- `let` & `const` → block‑scoped (exist only inside `{}` blocks).  
- A **function body is also a block**, so variables declared with `let`/`const` inside a function are local to that function.  
- They cannot be accessed outside the function.

### Example
```js
function demo() {
  let x = 10;   // block‑scoped → only inside function
  const y = 20; // block‑scoped → only inside function
  console.log(x, y); // works
}

demo();

console.log(x); // ❌ ReferenceError
console.log(y); // ❌ ReferenceError
```

Here’s the **interview‑ready correction and explanation** for your code:

```js
function scope() {
  var a = 10;     // function-scoped
  let x = 100;    // block-scoped → here the block is the function

  if (true) {
    let b = 20;   // block-scoped → only inside this if-block
    const c = 30; // block-scoped → only inside this if-block
    console.log(b, c, x); // ✅ works → b & c exist inside if-block, x exists in function
  }

  // console.log(b, c); // ❌ ReferenceError → b & c die with the if-block
  console.log(x);       // ✅ works → x lives in function block
}

scope();

console.log(x); // ❌ ReferenceError → x dies with the function block
```

### 🔑 Key points
- `var` → function‑scoped (lives for the whole function).  
- `let` & `const` → block‑scoped (die when the block ends).  
- A **function itself is a block**, so `let`/`const` inside a function are local to that function.  

👉 *`let`/`const` are block‑scoped — inside a function they vanish outside, while `var` survives across the whole function but not outside it.*