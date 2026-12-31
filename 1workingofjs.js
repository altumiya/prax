// JAVASCRIPT — STEP-BY-STEP MASTER NOTES
// A single reference file combining the basic concepts practiced across this repository. Read from top to bottom.

// HISTORY OF console.log()

// Before console.log(), developers often used alert() to inspect values.
// In 1999, console.log() appeared in Netscape's JavaScript Console.
// It allowed developers to inspect values without interrupting webpage execution.
// In 2006, Firebug popularized modern browser debugging.
// Today, console.log() is widely supported in browsers and Node.js.
// It is part of the Console API, not the core JavaScript language.

// PART 1: JAVASCRIPT EXECUTION CONTEXT & CALL STACK

let val1 = 10;
let val2 = 5;

function addnum(num1, num2) {
  let total = num1 + num2;
  return total;
}

let result1 = addnum(val1, val2);
let result2 = addnum(10, 2);

console.log("Execution example:", result1, result2); // 15 12

// When a JavaScript program starts:
// 1. A Global Execution Context (GEC) is created.
// 2. In the browser, global this refers to window. In Node.js, it refers to the Node global context/module wrapper.
// 3. In the memory creation phase, declarations are registered.
// 4. In the execution phase, code is run line by line.

// Memory creation phase:
// - let/const: allocated but uninitialized in the Temporal Dead Zone (TDZ).
// - var: allocated and initialized to undefined.
// - Function declarations: the complete function is stored.

// Function addnum memory phase:
// num1 -> undefined; num2 -> undefined; total -> undefined
// Function addnum execution phase:
// num1 = 10; num2 = 5; total = 15; return 15
// Its mini execution context is then removed from the call stack.

// Call stack example:
function callOne() {
  callTwo();
  console.log("Call One finished");
}

function callTwo() {
  console.log("Call Two finished");
}

callOne();

// Call stack state:
// [ callTwo ] <- last in, pops first
// [ callOne ] <- pops second
// [ Global ]  <- pops last
// LIFO = Last In, First Out.

// JavaScript is single-threaded and synchronous at the call-stack level:
// only one top-level statement or function runs at a time.

function safeRecursion() {
  // Infinite recursion should never be run:
  // safeRecursion();
  // It would repeatedly push frames onto the call stack.
}

// An endless call stack eventually throws:
// RangeError: Maximum call stack size exceeded


// PART 2: VALUES, TYPES & VARIABLES

let primitiveString = "Altaf";
let primitiveNumber = 31;
let primitiveBoolean = true;
let primitiveUndefined;
let primitiveNull = null;
let primitiveBigInt = 10n;
let primitiveSymbol = Symbol("key");

console.log(typeof primitiveString);  // "string"
console.log(typeof primitiveNumber);  // "number"
console.log(typeof primitiveBoolean); // "boolean"
console.log(typeof primitiveUndefined); // "undefined"
console.log(typeof primitiveNull);    // "object" (legacy JavaScript behavior)
console.log(typeof primitiveBigInt);  // "bigint"
console.log(typeof primitiveSymbol);  // "symbol"
console.log(typeof NaN);              // "number"
console.log(typeof function () {});   // "function"

// Primitive values include string, number, boolean, undefined, null,
// bigint and symbol. Most primitives are copied by value.
// Objects, arrays and functions are non-primitives and are copied by reference.

// var: function-scoped or global-scoped, hoisted and initialized as undefined.
// let: block-scoped, hoisted but in the TDZ until initialization.
// const: block-scoped, hoisted and TDZ protected, and cannot be reassigned.

console.log("var hoisting example:", typeof hoistedVar); // "undefined"
var hoistedVar = 10;

function declarationIsHoisted() {
  return "Function declarations are available in their scope before execution reaches them.";
}

console.log(declarationIsHoisted());

// Do not access let/const before their declaration:
// console.log(letExample); // ReferenceError
let letExample = 20;

// ReferenceError: variable is missing or inaccessible.
// TypeError: variable exists, but the attempted operation is invalid for its type.

// PART 3: STACK, HEAP, COPYING & SHALLOW/DEEP COPIES

// Stack: commonly used for primitive values and references.
// Heap: commonly used for object and array storage.
// Stack copy: primitive values create independent values.
// Heap copy: object/array assignment creates another reference to the same data.

let user1 = "altaf";
let user2 = user1;
user2 = "altumiya";
console.log("Primitive copy:", user1, user2); // altaf altumiya

let userOne = { email: "altaf@example.com", password: "12345" };
let userTwo = userOne;
userTwo.email = "altumiya@example.com";
console.log("Shared object reference:", userOne.email, userTwo.email);

const original = {
  name: "Altaf",
  address: { city: "Mumbai" },
  skills: ["JavaScript", "TypeScript"]
};

const shallowCopy = { ...original };
shallowCopy.name = "Ahmed";              // independent top-level primitive
shallowCopy.address.city = "Pune";       // shared nested object
console.log("Shallow copy result:", original.address.city); // Pune
console.log(shallowCopy.name) // Ahmed

const deepCopy = structuredClone(original);
deepCopy.address.city = "Delhi";
deepCopy.skills.push("Python");
console.log("Deep copy result:", original.address.city); // Pune
console.log(deepCopy.skills) // [ 'JavaScript', 'TypeScript', 'Python' ]

// JSON.parse(JSON.stringify(obj)) can copy simple objects, but loses
// functions, undefined values, symbols and special types. structuredClone() is the safer native deep-copy tool when supported.

// PART 4: OPERATORS, COERCION & SWITCH

console.log("Type coercion:", "100" + 50); // "10050" — string concatenation
console.log("Type coercion:", "100" - 50); // 50 — numeric conversion
console.log("Type coercion:", "100" * 2);  // 200
console.log("Type coercion:", "100" / 2);  // 50

console.log(Number("33abc")); // NaN
console.log(Number(null));     // 0
console.log(Boolean(""));      // false
console.log(Boolean("altaf")); // true
console.log(+"");              // 0
console.log(+true);            // 1

// Equality:
// == performs loose equality and can convert types.
// === performs strict equality and compares type as well as value.
// Prefer === unless loose equality is intentionally needed.

// Logical operators:
// &&: stops and returns the first falsy value, otherwise the last value.
// ||: stops and returns the first truthy value, otherwise the last value.
// ??: only falls back for null or undefined, not 0, false or "".

console.log("Nullish fallback:", null ?? "Guest"); // Guest
console.log("Age with ??:", 0 ?? 18); // 0
console.log("Age with ||:", 0 || 18); // 18

// Falsy values: false, 0, -0, 0n, "", null, undefined, NaN.
// Empty arrays [] and empty objects {} are truthy.

let day = 2;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  default:
    console.log("Invalid day");
}

// PART 5: CONSOLE, DATE & DEBUGGING UTILITIES

const now = new Date();
console.log(now.toString()); //Thu Dec 31 2026 12:27:28 GMT+0000 (Coordinated Universal Time)
console.log(now.toDateString()); //Thu Dec 31 2026
console.log(now.toLocaleString()); // 12/31/2026, 12:27:28 PM

const dateExample = new Date(2023, 0, 23, 5, 7);
console.log(dateExample.toLocaleString()); // 1/23/2023, 5:07:00 AM
// For new Date(year, monthIndex, ...), monthIndex is 0-based.

console.table(
  [
    { id: 101, name: "Amit", department: "Engineering" },
    { id: 102, name: "Priya", department: "Design" }
  ],
  ["name", "department"]
);  // give in table format 

console.count("click"); //1
console.count("click"); //2 
console.countReset("click"); //0
console.count("click"); //1

console.time("basicTimer");
for (let i = 0; i < 1000; i++) {}
console.timeEnd("basicTimer"); // basicTimer: 0.022ms

// PART 6: CONDITIONS & LOOPS

const loopNumber = 7;
if (loopNumber > 10) {
  console.log("Greater than 10");
} else if (loopNumber === 7) {
  console.log("Exactly 7");
} else {
  console.log("Some smaller number");
}

// for loop: fixed count or array index.
for (let i = 1; i <= 5; i++) {
  console.log("for:", i);
}

// while loop: condition is checked before the body runs.
let whileIndex = 0;
while (whileIndex < 3) {
  console.log("while:", whileIndex);
  whileIndex++;
}

// do...while loop: body runs once before the condition is checked.
let doIndex = 1;
do {
  console.log("do while:", doIndex);
  doIndex++;
} while (doIndex <= 3);

for (let i = 1; i <= 5; i++) {
  if (i === 3) continue; // skips this iteration
  if (i === 5) break;    // stops the loop
  console.log("break/continue:", i);
}

// Nested loop example:
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
}

// PART 7: ARRAYS

const fruits = ["apple", "banana", "cherry"];
console.log(fruits.length); // 3

fruits.push("blueberry"); // add at end
fruits.pop();              // remove from end
fruits.unshift("kiwi");   // add at start
fruits.shift();            // remove from start

console.log(fruits.join(" - ")); // converts array to string
console.log(fruits.indexOf("banana")); // first index or -1
console.log(fruits.includes("banana")); // true/false

// slice does not modify the original array:
console.log(fruits.slice(1, 3));  // [ 'banana', 'cherry' ]

// splice modifies the original array:
const spliceExample = [1, 2, 3, 4, 5];
spliceExample.splice(2, 2, 99, 100); // start, deleteCount, replacements
console.log("Splice:", spliceExample); // Splice: [ 1, 2, 99, 100, 5 ]

const arrayA = [1, 2, 3];
const arrayB = [4, 5, 6];
const mergedArray = [...arrayA, ...arrayB];
console.log("Merged:", mergedArray);  // Merged: [ 1, 2, 3, 4, 5, 6 ]
console.log("Concat:", arrayA.concat(arrayB)); // Concat: [ 1, 2, 3, 4, 5, 6 ]

console.log("Nested flat:", [1, 2, [3, [4, 5]]].flat(Infinity)); // Nested flat: [ 1, 2, 3, 4, 5 ]
console.log("Array from string:", Array.from("Altaf")); //Array from string: [ 'A', 'l', 't', 'a', 'f' ]
console.log("Array.isArray:", Array.isArray("Altaf")); // Array.isArray: true
console.log("Array.of:", Array.of(100, 200, 300)); // Array.of: [ 100, 200, 300 ]

// Array destructuring:
const [firstFruit, , thirdFruit] = ["apple", "banana", "cherry"];
console.log(firstFruit, thirdFruit); // apple , cherry 

// Arrays are copied by reference by assignment:
let arrayReferenceA = [1, 2, 3];
let arrayReferenceB = arrayReferenceA;
arrayReferenceB[0] = 99;
console.log("Reference copy:", arrayReferenceA); // [99, 2, 3]

// Spread creates a one-level copy:
let arrayCopyA = [1, 2, 3];
let arrayCopyB = [...arrayCopyA];
arrayCopyB[0] = 99;
console.log("Independent copy:", arrayCopyA); // [1, 2, 3]

// Array iteration methods:
const numbers = [1, 2, 3, 4, 5];

numbers.forEach((value, index) => {
  console.log("forEach:", index, value);
});


// Array iteration methods:
const numbers = [1, 2, 3, 4, 5];

numbers.forEach((value, index) => {
  console.log("forEach:", index, value);
});


// Array iteration methods:
const numbers = [1, 2, 3, 4, 5];

numbers.forEach((value, index) => {
  console.log("forEach:", index, value); // iterate value and index
});

const filtered = numbers.filter(value => value > 3);
const mapped = numbers.map(value => value * 10);

const filtered = numbers.filter(value => value > 3);
const mapped = numbers.map(value => value * 10);

const filtered = numbers.filter(value => value > 3);
const mapped = numbers.map(value => value * 10);
const found = numbers.find(value => value > 3);
const hasEven = numbers.some(value => value % 2 === 0);
const allPositive = numbers.every(value => value > 0);

console.log({ filtered, mapped, found, hasEven, allPositive });
/* {
  filtered: [ 4, 5 ],
  mapped: [ 10, 20, 30, 40, 50 ],
  found: 4,
  hasEven: true,
  allPositive: true
} */

const sum = numbers.reduce((accumulator, current) => accumulator + current, 0);
console.log("Reduce sum:", sum); // 15

const cart = [
  { itemName: "Soap", price: 400 },
  { itemName: "Oil", price: 700 }
];
const cartTotal = cart.reduce((total, item) => total + item.price, 0);
console.log("Cart total:", cartTotal);

// Set is useful for repeated-value logic:
const repeatedData = [1, 2, 3, 2, 4, 5, 3];
const seen = new Set();
const repeated = new Set();

for (const item of repeatedData) {
  if (seen.has(item)) repeated.add(item);
  else seen.add(item);
}
console.log("Repeated values:", [...repeated]); //[2..3] ... gice new array not set

// Find a repeated pair with XOR only works for exactly one unpaired number:
const xorData = [2, 3, 4, 2, 3];
let uniqueXor = 0;
for (const value of xorData) uniqueXor ^= value;
console.log("XOR unique value:", uniqueXor); // 4


// ============================================================
// PART 8: STRINGS
// ============================================================

const stringValue = "hello world";
console.log(stringValue.length);
console.log(stringValue[1]);          // "e"
console.log(stringValue.charAt(1));   // "e"
console.log(stringValue.at(-1));      // "d"

// Out of bounds:
console.log(stringValue[50]);         // undefined
console.log(stringValue.charAt(50));  // ""

console.log(stringValue.indexOf("world")); // 6
console.log(stringValue.indexOf("z"));     // -1
console.log(stringValue.includes("hello")); // true
console.log(stringValue.substring(0, 5)); // "hello"
console.log(stringValue.slice(-5));       // "world"

console.log("  hello  ".trim());
console.log("  hello  ".trimStart());
console.log("  hello  ".trimEnd());

console.log("I like cats".replace("cats", "dogs"));
console.log("cats cats".replaceAll("cats", "dogs"));
console.log("JavaScript is awesome".includes("awesome"));
console.log("apple,banana,mango".split(","));

// Strings are immutable: str[0] = "H" does not change str.


// ============================================================
// PART 9: NUMBERS & MATH
// ============================================================

const numberValue = 123.456;
console.log(numberValue.toFixed(2));   // "123.46"
console.log(numberValue.toPrecision(5)); // "123.46"
console.log((1000000).toLocaleString("en-IN")); // 10,00,000

console.log(Math.PI);
console.log(Math.abs(-10));
console.log(Math.round(4.5));
console.log(Math.ceil(4.1));
console.log(Math.floor(4.9));
console.log(Math.trunc(-4.9));
console.log(Math.max(10, 25, 5));
console.log(Math.min(10, 25, 5));

// Random decimal in [0, 1):
console.log(Math.random());

// Random integer from 0 to 9:
console.log(Math.floor(Math.random() * 10));

// Random integer from min to max, both inclusive:
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomBetween(10, 20));


// ============================================================
// PART 10: OBJECTS
// ============================================================

// Object literal:
const personObject = {
  name: "Altaf",
  age: 31,
  city: "Mumbai",
  greet() {
    return `Hello ${this.name}`;
  }
};

console.log(personObject.name);
console.log(personObject["city"]);
console.log(personObject.greet());

// Symbol key:
const objectSymbol = Symbol("id");
const symbolObject = { [objectSymbol]: "unique-key" };
console.log(symbolObject[objectSymbol]);

// Object methods:
console.log(Object.keys(personObject));
console.log(Object.values(personObject));
console.log(Object.entries(personObject));
console.log(Object.hasOwn(personObject, "age"));

// Object destructuring:
const { name: fullName, age, city = "Unknown" } = personObject;
console.log(fullName, age, city);

// Object merging:
const objectA = { a: 1, b: 2 };
const objectB = { b: 20, c: 3 };
const mergedObject = { ...objectA, ...objectB }; // objectB wins duplicate keys
console.log(mergedObject); // { a:1, b:20, c:3 }

const objectArray = [
  { department: "BE", name: "Jane" },
  { department: "FE", name: "John" },
  { department: "BE", name: "James" }
];

const groupedByDepartment = objectArray.reduce((group, person) => {
  if (!group[person.department]) group[person.department] = [];
  group[person.department].push(person.name);
  return group;
}, {});
console.log(groupedByDepartment);

const frozenObject = { name: "Altaf" };
Object.freeze(frozenObject);
// frozenObject.name = "Ahmed"; // ignored or throws in strict mode
console.log(Object.isFrozen(frozenObject)); // true


// ============================================================
// PART 11: FUNCTIONS
// ============================================================

// Function declaration:
function calculateTotal(price, gstRate) {
  const tax = price * (gstRate / 100);
  return price + tax;
}
console.log(calculateTotal(1000, 18)); // 1180

// Function expression:
const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(5, 10)); // 50

// Arrow function:
const add = (a, b) => a + b;
const square = number => number * number;
const getObject = () => ({ username: "altaf" });
console.log(add(2, 4), square(5), getObject());

// Function reference vs execution:
const billingHelper = calculateTotal;
console.log(billingHelper(2000, 18)); // 2360

// Missing arguments become undefined:
function missingArgumentExample(a, b) {
  return a + b;
}
console.log(missingArgumentExample(5)); // NaN

// Rest parameters collect extra arguments:
function collectArguments(first, second, ...remaining) {
  return { first, second, remaining };
}
console.log(collectArguments(200, 300, 500, 700));

// Object argument:
function handleObject({ username, price }) {
  console.log(`username is ${username} and price is ${price}`);
}
handleObject({ username: "altaf", price: 500 });

// Functions can receive array arguments:
function getThird(array) {
  return array[2];
}
console.log(getThird([10, 20, 30, 40])); // 30

// IIFE: immediately invoked function expression:
(function setupNamedIIFE() {
  const privateValue = "hidden";
  console.log("IIFE setup:", privateValue);
})();

(() => {
  console.log("Arrow IIFE executed immediately");
})();

// Semicolons before IIFEs are recommended when starting another statement
// after a previous expression to prevent accidental call chaining.


// ============================================================
// PART 12: this, REGULAR FUNCTIONS & ARROW FUNCTIONS
// ============================================================

const thisUser = {
  name: "Aarav",
  regular() {
    console.log("regular this:", this.name); // Aarav
  },
  arrow: () => {
    console.log("arrow this:", this.name); // undefined in this object context
  },
  delayed() {
    setTimeout(() => {
      // Arrow borrows this from delayed().
      console.log("delayed arrow this:", this.name); // Aarav
    }, 100);
  }
};

thisUser.regular();
thisUser.arrow();
thisUser.delayed();

// Regular functions decide this from how they are called.
// Arrow functions do not create their own this; they capture it lexically.


// ============================================================
// PART 13: SCOPE, CLOSURES & CURRYING
// ============================================================

// Lexical scope means inner functions can access variables from outer scopes.
function lexicalOuter() {
  const outerName = "altaf";

  function lexicalInner() {
    console.log("Lexical scope:", outerName);
  }

  lexicalInner();
}
lexicalOuter();

// Closure: a function retains access to variables from its outer scope,
// even after the outer function has returned.
function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2

// Closure-based running sum:
function sumCurried(initial) {
  let total = initial;

  function inner(next) {
    if (next === undefined) return total;
    total += next;
    return inner;
  }

  return inner;
}

console.log(sumCurried(1)(2)(3)(4)()); // 10

// Practical closure: the returned callback remembers its color.
function clickHandler(color) {
  return function () {
    console.log(`DOM color would be: ${color}`);
  };
}

const orangeClick = clickHandler("orange");
const greenClick = clickHandler("green");
orangeClick();
greenClick();


// ============================================================
// PART 14: PROMISES & ASYNC JAVASCRIPT
// ============================================================

const basicPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const error = false;
    if (!error) resolve({ username: "altaf", email: "altaf@example.com" });
    else reject("Something went wrong");
  }, 100);
});

basicPromise
  .then(user => {
    console.log("Promise resolved:", user);
    return user.username;
  })
  .then(username => console.log("Username:", username))
  .catch(error => console.log("Promise rejected:", error));

// Promise states: pending, fulfilled/resolved, rejected.
// then handles fulfillment, catch handles rejection.

async function fetchUserExample() {
  try {
    const user = await basicPromise;
    console.log("Async/await user:", user);
  } catch (error) {
    console.log("Async/await error:", error);
  } finally {
    console.log("Async/await finally always runs");
  }
}

fetchUserExample();

// setTimeout runs once after a delay.
// setInterval runs repeatedly until cleared.
const timeoutId = setTimeout(() => console.log("Timeout example"), 100);
clearTimeout(timeoutId); // cancels the timeout before it fires


// ============================================================
// PART 15: PROTOTYPES, CONSTRUCTORS & CLASSES
// ============================================================

// Constructor function:
function CreateUser(username, score = 0) {
  this.username = username;
  this.score = score;
}

CreateUser.prototype.increment = function () {
  this.score++;
};

CreateUser.prototype.printMe = function () {
  console.log(`User ${this.username} has score ${this.score}`);
};

const prototypeUser = new CreateUser("altaf", 25);
prototypeUser.increment();
prototypeUser.printMe();

// prototype chain:
// Object.create/constructor instances inherit methods from their prototype.
Object.prototype.altaf = function () {
  console.log("This method is available through Object.prototype");
};
({}).altaf();

// Function borrowing using call:
function SetUsername(username) {
  this.username = username;
}

function CreateFullUser(username, email, password) {
  SetUsername.call(this, username);
  this.email = email;
  this.password = password;
}

const fullUser = new CreateFullUser("altaf", "altaf@example.com", "1234");
console.log(fullUser);

// ES6 class syntax:
class UserClass {
  constructor(username) {
    this.username = username;
  }

  logMe() {
    console.log(`username is ${this.username}`);
  }
}

class TeacherClass extends UserClass {
  constructor(username, email, password) {
    super(username);
    this.email = email;
    this.password = password;
  }

  addCourse() {
    console.log(`Course added by ${this.username}`);
  }
}

const teacher = new TeacherClass("Altaf", "altaf@example.com", "secret");
teacher.logMe();
teacher.addCourse();

// Getters and setters:
class PasswordUser {
  constructor(email, password) {
    this.email = email;
    this.password = password;
  }

  get password() {
    return `${this._password}altu`;
  }

  set password(value) {
    this._password = value;
  }
}

const passwordUser = new PasswordUser("altaf@example.com", "abc");
console.log(passwordUser.password);


// ============================================================
// PART 16: DOM BASICS
// ============================================================

// The browser provides document and window. JavaScript itself also runs
// in Node.js, where browser DOM APIs are not present.

// document.createElement("li") — create a new element
// element.textContent = "python" — safe plain text
// element.appendChild(child) — add a child to a parent
// parent.querySelector("li") — find the first matching element
// parent.querySelectorAll("li") — find all matching elements
// element.replaceWith(newElement) — replace an element
// element.remove() — remove an element
// element.outerHTML = "<li>TypeScript</li>" — replace as HTML

// DOM browser example:
// const list = document.querySelector(".language");
// const li = document.createElement("li");
// li.textContent = "JavaScript";
// list.appendChild(li);

// Event listeners:
// button.addEventListener("click", function (event) {
//   console.log(event.target);
// });

// Timer IDs:
// const timeoutId = setTimeout(callback, 2000);
// clearTimeout(timeoutId);
// const intervalId = setInterval(callback, 1000);
// clearInterval(intervalId);

// bind can explicitly preserve the correct this in a callback:
// document.querySelector("button").addEventListener(
//   "click",
//   this.handleClick.bind(this)
// );


// ============================================================
// PART 17: LOGIC BUILDING PATTERNS
// ============================================================

// Count occurrences:
function countOccurrences(values, target) {
  let count = 0;
  for (const value of values) {
    if (value === target) count++;
  }
  return count;
}
console.log(countOccurrences([10, 20, 10, 30, 10], 10)); // 3

// Duplicate values:
function findDuplicates(values) {
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];
}
console.log(findDuplicates([5, 10, 20, 5, 30, 10, 40])); // [5, 10]

// Longest string:
function longestString(values) {
  let longest = "";
  for (const value of values) {
    if (value.length > longest.length) longest = value;
  }
  return longest;
}
console.log(longestString(["apple", "banana", "blueberry"])); // blueberry

// Reverse array without mutating input:
function reverseArray(values) {
  const reversed = [];
  for (let i = values.length - 1; i >= 0; i--) reversed.push(values[i]);
  return reversed;
}
console.log(reverseArray([2, 4, 7, 90]));

// Palindrome:
function isPalindrome(value) {
  const normalized = value.toLowerCase();
  return normalized === normalized.split("").reverse().join("");
}
console.log(isPalindrome("Madam")); // true

// FizzBuzz:
for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}

// Fibonacci:
let fibA = 0;
let fibB = 1;
for (let i = 0; i < 10; i++) {
  console.log("Fibonacci:", fibA);
  const next = fibA + fibB;
  fibA = fibB;
  fibB = next;
}


// ============================================================
// PART 18: HTTP, API & APPLICATION FLOW
// ============================================================

// Web application flow:
// User -> React/Form -> Express API -> MongoDB -> Express Response -> React UI

// Frontend responsibility:
// - Display UI and collect input
// - Run convenient form validation
// - Send API requests
// - Display loading, success and error states

// Backend responsibility:
// - Receive requests
// - Revalidate data
// - Authenticate and authorize users
// - Apply business rules
// - Communicate with the database
// - Handle errors and return HTTP responses

// Frontend validation improves experience. Backend validation is mandatory
// because users can bypass the frontend and call APIs directly.

// Login flow:
// 1. User submits email/password.
// 2. React sends a POST request.
// 3. Express validates the request.
// 4. Express finds the user in MongoDB.
// 5. bcrypt compares the password with the stored hash.
// 6. A session or token is created if valid.
// 7. Express responds; React updates or redirects.

// Password hashing is one-way. It is not encryption.

// REST-style routes:
// GET    /api/enquiries       -> retrieve a collection
// POST   /api/enquiries       -> create a resource
// GET    /api/enquiries/:id   -> retrieve one resource
// PUT    /api/enquiries/:id   -> generally replace a resource
// PATCH  /api/enquiries/:id   -> update selected fields
// DELETE /api/enquiries/:id   -> remove a resource

// PUT vs PATCH: PUT generally replaces; PATCH modifies selected fields.

// HTTP request:
// method + URL + headers + optional body

// HTTP response:
// status code + headers + optional body

// Common status codes:
// 200 OK: successful operation
// 201 Created: new resource created
// 204 No Content: success with no response body
// 400 Bad Request: invalid request data or invalid ID format
// 401 Unauthorized: authentication missing or invalid
// 403 Forbidden: authenticated, but not allowed
// 404 Not Found: resource does not exist
// 409 Conflict: request conflicts with existing state
// 500 Internal Server Error: unexpected server failure
// 502 Bad Gateway: upstream gateway response was invalid
// 503 Service Unavailable: service temporarily unavailable
// 504 Gateway Timeout: upstream did not respond in time


// ============================================================
// PART 19: BUG-FINDING & ERROR HANDLING
// ============================================================

// Debugging process:
// 1. Reproduce the issue consistently.
// 2. Observe expected and actual behavior.
// 3. Inspect Console, Network, request method, URL, payload,
//    response status/body, backend logs and database state.
// 4. Identify the actual root cause.
// 5. Fix the root cause, not the symptom.
// 6. Retest success, failure and edge cases.

// Bug: an incorrect defect in code, logic or configuration.
// Error response: a valid API response explaining why an operation failed.

// Example backend update should include:
// - try/catch or centralized error handling
// - validation of ID format and request body
// - a 404 response if the resource is absent
// - a 200/201 response for successful operations
// - a 500 response for unexpected server failures


// ============================================================
// PART 20: QUICK REVISION CHECKLIST
// ============================================================

// 1. Variables: const by default, let when reassignment is needed, avoid var.
// 2. Use === for most equality comparisons.
// 3. Primitive values copy by value; objects/arrays copy by reference.
// 4. Spread is shallow by default; structuredClone creates a deep copy.
// 5. Understanding hoisting and TDZ prevents initialization bugs.
// 6. Functions, scope and closures are the base of reusable JavaScript.
// 7. Regular function this differs from arrow-function lexical this.
// 8. for/while repeat work; for...of visits values; for...in visits keys.
// 9. map/filter/reduce transform arrays without manual loops in many cases.
// 10. Strings are immutable; slice supports negative indexes; split makes arrays.
// 11. Promise.then/catch and async/await handle asynchronous operations.
// 12. setTimeout runs once; setInterval repeats; clearTimeout/clearInterval stop timers.
// 13. Classes use constructor, methods, inheritance and super.
// 14. DOM methods find and change browser elements and listen for events.
// 15. HTTP APIs use methods, URLs, status codes, headers and bodies.
// 16. Debug systematically: reproduce, observe, inspect, identify, fix, retest.
