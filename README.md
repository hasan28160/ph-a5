1. Difference between var, let and const

var is function scoped and can be redeclared.
let is block scoped and can be reassigned but cannot be redeclared.
const is block scoped and cannot be reassigned.

2. Spread Operator

Spread operator expands arrays or objects.
Example: const arr=[1,2]
const newArr=[...arr,3]

3. map vs filter vs forEach

map--returns new array.
filter--returns elements that match condition.
forEach--loops through array but does not return new array.

4. Arrow Function

Arrow functions provide shorter syntax for writing functions.
Example: const add=(a,b)=>a+b

5. Template Literals

Template literals allow embedding variables in strings using backticks.
Example: const name="Hasan"
console.log(`Hello ${name}`)