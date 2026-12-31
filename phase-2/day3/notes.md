### inlcude-exlude in arrays ?

In arrays (and strings too), the `[start:end]` style of indexing means:

- **Start = include** → the element at `start` index is included.
- **End = exclude** → the element at `end` index is _not_ included.

```js
const arr = [10, 20, 30, 40, 50];

console.log(arr.slice(1, 3)); // [20, 30]
```

- `1` → included (`20`)
- `3` → excluded (`40` not taken)

_In `[start:end]`, start index is inclusive, end index is exclusive._

Not just arrays — the **include/exclude rule** (`start` inclusive, `end` exclusive) applies to other iterable types in JavaScript too:

- **Strings** → `str.slice(start, end)` works the same way.
  ```js
  "abcdef".slice(1, 4); // "bcd"
  ```
- **Typed Arrays** → e.g. `Uint8Array`, `Float32Array` also follow `[start:end]` slicing.
- **Array‑like objects** → anything that implements `.slice()` (like `arguments` in functions).

_The `[start:end]` include/exclude rule applies not only to arrays but also to strings, typed arrays, and array‑like objects in JS._

### **In JavaScript, both `slice()` and `substring()` extract parts of a string, but they differ in how they handle negative indices and swapped arguments.**

### 🔑 Core Similarities

- Both return a **new string** (original unchanged).
- Syntax: `str.slice(start, end)` vs `str.substring(start, end)`.
- If `end` is omitted → extracts till the end.
- If `start == end` → returns `""`.

| Feature              | `slice()`                                     | `substring()`                                          |
| -------------------- | --------------------------------------------- | ------------------------------------------------------ |
| **Negative indices** | Allowed → counts from end (`-1` = last char). | Not allowed → negatives treated as `0`.                |
| **start > end**      | Returns `""` (empty string).                  | Swaps arguments → works as if `substring(end, start)`. |
| **Consistency**      | Same behavior as `Array.slice()`.             | Legacy method, quirks with negatives/swaps.            |
| **Preferred use**    | More predictable, flexible.                   | Rarely used; mainly for old code.                      |

```js
const str = "Hello World";

// slice
str.slice(0, 5); // "Hello"
str.slice(-5); // "World" //  negative indices count from the end.
str.slice(5, 2); // "" (empty) // if start > end then it's return empty string

// substring
str.substring(0, 5); // "Hello"
str.substring(5, 2); // "llo" (swaps args) // swaps it like this [5,2] --> [2,5]
str.substring(-3, 5); // "Hello" (negatives → 0) // negative considered as 0.
console.log(s.substring(-5)); // negatives → treated as 0, so start = 0; end omitted → extracts entire string.
```

_Use `slice()` for strings — it supports negative indices and behaves consistently; `substring()` swaps arguments and treats negatives as 0, so it’s less predictable._

Great observation — let’s break down `s.slice(1, -5)` clearly:

- **Start = 1 (inclusive)** → begins at index `1` (the second character).  
- **End = -5 (exclusive)** → counts from the end, so it stops *5 characters before the end*.  
- Rule: `slice(start, end)` → start included, end excluded. Negative end means `length - 5`.

---

### ⚡ Example
```js
const s = "HelloWorld"; // length = 10

console.log(s.slice(1, -5)); 
// start = 1 → "e"
// end = -5 → index 5 (10 - 5)
// result = "ello" (chars 1 → 4)
``` 
*In `slice(start, end)`, negative `end` counts from the end; so `s.slice(1, -5)` extracts from index 1 up to `length-5` (exclusive).*  


```js
console.log(s.split('o')); 
// [ 'Hell', ', W', 'rld!' ]
```

### ⚡ Why this happens
- `split('o')` → breaks the string at every occurrence of `"o"`.  
- The `"o"` itself is **removed** from the result.  

*`split(separator)` divides a string into an array at each separator, removing the separator itself.*  

```js
let s = "Hello, World!";

console.log(s.length);            // 13 → length counts chars, starts from 1
console.log(s.toUpperCase());     // "HELLO, WORLD!" → all caps
console.log(s.toLowerCase());     // "hello, world!" → all lowercase
console.log(s.indexOf("World"));  // 7 → position of "World" (0‑based index)
console.log(s.includes("Hello")); // true → substring exists
console.log(s.slice(0, 5));       // "Hello" → slice(start incl, end excl)
console.log(s.substring(7, 12));  // "World" → substring(start incl, end excl)
console.log(s.replace("World","JS")); // "Hello, JS!" → replace first match
console.log(s.split(", "));       // ["Hello", "World!"] → split by separator
console.log("   hi   ".trim());   // "hi" → removes leading/trailing spaces
console.log("abc".repeat(3));     // "abcabcabc" → repeats string 3 times
console.log(s.startsWith("Hello"));// true → checks prefix
console.log(s.endsWith("!"));     // true → checks suffix
console.log(s.charAt(0));         // "H" → char at index 0
console.log(s[0]);                // "H" → bracket notation also works
```

```js
// Strings are NOT arrays in JS.
// They are primitive, immutable sequences of characters.
// You can access chars with index (like arrays), but cannot mutate them directly.
// Arrays are non‑primitive, mutable reference types.
```

*Strings behave like array‑like objects (indexable, iterable) but are primitive and immutable; arrays are reference types and mutable.*  
⚡ Example:
```js
let s = "Hello";
s[0] = "Y";      // ❌ no effect → strings immutable
let arr = ["H","e","l","l","o"];
arr[0] = "Y";    // ✅ ["Y","e","l","l","o"] → arrays mutable
```