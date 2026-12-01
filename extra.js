// Type Coercion (automatic type conversion).
console.log("100" + 50);  // Output: "10050" (Joins as text because of +)
console.log("100" - 50);  // Output: 50      (Does math because - only does math)
console.log("100" * 2);   // Output: 200     (Does math)
console.log("100" / 2);   // Output: 50      (Does math)

let day = 2;

switch (day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  case 3:
    console.log("Wednesday");
    break;

  default:
    console.log("Invalid day");
}

// bigint 0n is falsy, any other bigint is truthy
// [ ] empty array and { } empty object is truthy

//The Nullish Coalescing Operator (??) in JavaScript is used to provide a default value when something is null or undefined.

//Basic example
let username = null;

let name = username ?? "Guest";

console.log(name);

//Output:

//Guest

//Because username is null, "Guest" is used.

//The important difference: ?? vs ||
let age = 0;

console.log(age ?? 18); // 0
console.log(age || 18); // 18

//Why?

// ?? → uses the right side only if the left side is null or undefined
// || → uses the right side if the left side is any falsy value (0, "", false, null, undefined, NaN)

// JS ENGINE vs. WINDOW OBJECT

// 1. JS ENGINE (e.g., Chrome's V8):
// - It is the core translator/brain that understands pure JavaScript syntax.
// - It handles variables, loops, functions, math, and memory.
// - It works everywhere (Browsers, Node.js, servers).

const price = 500;              // Handled by JS Engine
function addTax(amt) {          // Handled by JS Engine
  return amt + 50;
}

// 2. WINDOW OBJECT (Provided by the Browser, NOT the JS Engine):
// - The JS Engine does NOT know what a screen, button, popup, or timer is.
// - The Browser wraps the JS Engine and provides the 'window' object as a toolbox.
// - 'window' represents the open browser tab and gives JS access to Browser APIs.

window.alert("Order placed!");  // Browser UI feature (exists on 'window', not in Engine)
window.setTimeout(() => {}, 1000); // Browser timer API
console.log(window.document);   // HTML webpage (DOM) lives inside 'window'

// KEY DIFFERENCE IN ONE LINE:
// The JS Engine executes your JS logic, while the 'window' object is the 
// browser's global toolbox that lets JS interact with the webpage and tab.
