// WHAT IS AN OBJECT?
// An unordered collection of `key: value` pairs (properties).
// - Keys are ALWAYS converted to Strings (or Symbols).
// - Average O(1) lookup, insertion, and deletion — making `{}` the fastest
//   built-in hash table / frequency register in JavaScript DSA!

// 1. CREATING AN OBJECT (OBJECT LITERAL vs SINGLETON / CONSTRUCTOR)
// A. Object Literal `{}` — Preferred, cleanest, and most common way
const user = {
  name: "Altaf",
  age: 30,
  city: "Mumbai",
  isStudent: true,
  "full name": "Altaf Hussain" // Keys with spaces/hyphens MUST be in quotes
};

// B. Singleton / Constructor Object (`new Object()`)
const singletonUser = new Object();
singletonUser.name = "Altaf";
singletonUser.age = 30;
singletonUser.city = "Mumbai";
console.log(singletonUser); // { name: 'Altaf', age: 30, city: 'Mumbai' }

// 2. READING PROPERTIES (DOT vs BRACKET NOTATION vs SYMBOLS)
// A. Dot Notation (`.`) -> Use when you know the EXACT static key name
console.log(user.name);           // "Altaf" (automatically treats `name` as string)

// B. Bracket Notation (`[]`) -> REQUIRED when:
//    1. Key is stored inside a variable (MOST COMMON IN DSA LOOPS!)
//    2. Key has spaces, hyphens, or starts with a number
const keyVar = "age";
console.log(user[keyVar]);        // 30 (evaluates variable `keyVar` -> user["age"])
console.log(user.keyVar);         // undefined (looks for literal key "keyVar"!)
console.log(user["age"]);         // 30 (string key inside quotes)
console.log(user["full name"]);   // "Altaf Hussain" (dot notation throws SyntaxError)

// C. Symbol Properties -> Use `[]` WITHOUT quotes (quotes look for a string key)
const mySym = Symbol("key12");
const jsUser = {
  name: "altaf",
  [mySym]: "key1"
};
console.log(jsUser[mySym]);        // "key1"
console.log(jsUser["mySym"]);      // undefined
console.log(typeof mySym);         // "symbol"
console.log(typeof jsUser[mySym]); // "string"

// 3. ADDING, UPDATING & DELETING PROPERTIES (CRUD)
const stats = { wins: 5 };

stats.losses = 2;       // ADD new property
stats.wins = 6;         // UPDATE existing property
delete stats.losses;    // DELETE property completely

console.log(stats);     // { wins: 6 }

// 4. CHECKING IF A KEY EXISTS (DSA SAFE PATTERNS)
const scores = { altaf: 0, riya: 85, isLoggedIn: false };

// ❌ TRAP: `if (scores.altaf)` fails when the value is `0`, `false`, or `""`!
// ✅ SAFE WAY 1: Check against `undefined`
if (scores["altaf"] !== undefined) {
  console.log("Altaf exists!");
}

// ✅ SAFE WAY 2: `Object.hasOwn(obj, key)` (Modern ES2022+ — preferred over `.hasOwnProperty()`)
// Checks if the key exists regardless of value, ignores prototype keys,
// and works even on null-prototype objects (`Object.create(null)`).
console.log(Object.hasOwn(scores, "altaf"));      // true
console.log(Object.hasOwn(scores, "isLoggedIn")); // true
console.log(Object.hasOwn(scores, "toString"));   // false (safe from prototype!)

// Legacy way (avoid if object might lack Object.prototype):
console.log(scores.hasOwnProperty("altaf"));      // true

// 5. LOOPING THROUGH AN OBJECT (4 WAYS)
const freq = { 10: 3, 20: 2, 40: 1 };

// Method 1: `for...in` (Classic loop — zero extra arrays created, O(1) space)
for (const key in freq) {
  console.log(`${key} -> ${freq[key]}`);
}

// Method 2: `Object.keys(obj)` -> Returns array of all keys: ["10", "20", "40"]
Object.keys(freq).forEach((key) => {
  console.log("Key:", key);
});

// Method 3: `Object.values(obj)` -> Returns array of all values: [3, 2, 1]
for (const count of Object.values(freq)) {
  console.log("Count:", count);
}

// Method 4: `Object.entries(obj)` -> Returns `[key, value]` pairs (note: skips Symbol keys!)
for (const [key, count] of Object.entries(freq)) {
  console.log(`${key} appears ${count} times`);
}

// 6. OBJECT DESTRUCTURING (UNPACKING, RENAMING & DEFAULTS)
const userDetails = {
  firstName: "John",
  userAge: 32,
  location: "Mumbai"
};

// Basic unpacking
const { firstName, userAge, location } = userDetails;
console.log(firstName, userAge, location); // "John" 32 "Mumbai"

// Renaming (`oldKey: newVar`) & Default Values (`key = defaultVal`)
const laptop = { brand: "Dell", model: "XPS 15" };
const { brand: manufacturer, model, ram = "16GB" } = laptop;
console.log(manufacturer); // "Dell"
console.log(model);        // "XPS 15"
console.log(ram);          // "16GB" (falls back because `ram` doesn't exist)

// 7. MERGING, COMPUTED KEYS & SHALLOW vs DEEP COPY
// A. Computed Property Names (`[variable]`) -> Create dynamic keys on the fly
const dynamicKey = "score";
const player = { [dynamicKey]: 100 }; // { score: 100 }

// B. Merging Objects (Spread `{...}` vs `Object.assign()`)
// Later keys overwrite earlier ones when keys collide.
const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };

// Always pass `{}` as target in Object.assign so `obj1` isn't mutated in-place
const assignedMerge = Object.assign({}, obj1, obj2);
const spreadMerge = { ...obj1, ...obj2 };
console.log(spreadMerge); // { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

// C. Shallow Copy Trap (`{ ...obj }` or `Object.assign`)
// Copies top-level primitives, but nested objects/arrays still share memory references!
const original = {
  name: "Altaf",
  details: { city: "Mumbai", skills: ["JS", "TS"] }
};

const shallowCopy = { ...original };
shallowCopy.name = "Ahmed";          // Mutates ONLY shallowCopy
shallowCopy.details.city = "Delhi";  // ❌ Mutates BOTH original & shallowCopy!
console.log(original.details.city);  // "Delhi"

// Reset
original.details.city = "Mumbai";

// D. True Deep Copy (`structuredClone(obj)`)
// Duplicates all nested objects/arrays independently without sharing references.
// Why `structuredClone()` beats `JSON.parse(JSON.stringify(obj))`:
// - Preserves `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, `Blob`
// - Handles circular references without crashing
// - Note: Neither clones functions (throws DataCloneError in structuredClone)
const deepCopy = structuredClone(original);
deepCopy.name = "Zaid";
deepCopy.details.city = "Pune";          // ✅ Mutates ONLY deepCopy
deepCopy.details.skills.push("Python");

console.log(original.details); // { city: 'Mumbai', skills: [ 'JS', 'TS' ] }
console.log(deepCopy.details); // { city: 'Pune', skills: [ 'JS', 'TS', 'Python' ] }

// 8. OPTIONAL CHAINING (`?.`) — PREVENT "Cannot read properties of undefined"
// Safely accesses deeply nested properties; returns `undefined` instead of crashing.
const profile = { name: "Altaf" }; // `address` does not exist!

// console.log(profile.address.city); // ❌ TypeError: Cannot read properties of undefined
console.log(profile.address?.city);   // ✅ undefined (No crash!)

const lookupKey = "city";
console.log(profile.address?.[lookupKey]); // ✅ undefined (works with dynamic keys)

// 9. OBJECT METHODS & `this` KEYWORD
const counter = {
  name: "Altaf",
  count: 0,
  // Shorthand method syntax
  increment() {
    this.count++;
  },
  // Function without `return` outputs its log, then evaluates to `undefined`
  greetVoid() {
    console.log("hello altumiya");
  },
  // Using `this` to access sibling properties
  greetReturn() {
    return `hello ${this.name}`;
  }
};

counter.increment();
console.log(counter.count);         // 1
console.log(counter.greetVoid);     // [Function: greetVoid] (without `()` returns reference)
console.log(counter.greetVoid());   // Logs "hello altumiya", then logs `undefined`
console.log(counter.greetReturn()); // "hello Altaf"

// 10. LOCKING OBJECTS (`Object.freeze` vs `Object.seal`)
// A. Object.freeze(obj) -> STRICT LOCK: Cannot add, delete, or modify ANY property.
const frozenUser = { name: "Altaf", age: 30 };
Object.freeze(frozenUser);

frozenUser.name = "Ahmed"; // Ignored (throws TypeError in strict mode)
frozenUser.city = "Mumbai"; // Ignored
delete frozenUser.age;      // Ignored

console.log(frozenUser);                  // { name: 'Altaf', age: 30 }
console.log(Object.isFrozen(frozenUser)); // true

// B. Object.seal(obj) -> PARTIAL LOCK: Cannot add/delete keys, CAN modify existing values.
const appState = { status: "open" };
Object.seal(appState);

appState.status = "closed"; // ✅ Allowed
appState.newKey = true;     // ❌ Blocked
delete appState.status;     // ❌ Blocked
console.log(appState);      // { status: 'closed' }

// 11. ARRAY OF OBJECTS -> TRANSFORMATIONS (`reduce` & `Object.groupBy`)
const developers = [
  { first: "John", last: "Doe", dept: "FE", commits: 10 },
  { first: "Jane", last: "Doe", dept: "BE", commits: 15 },
  { first: "James", last: "Bond", dept: "BE", commits: 8 }
];

// Pattern A: Group specific field values by category using `.reduce()`
const devsByDept = developers.reduce((acc, curr) => {
  acc[curr.dept].push(curr.first);
  return acc;
}, { BE: [], FE: [] });
console.log(devsByDept); // { BE: [ 'Jane', 'James' ], FE: [ 'John' ] }

// Pattern B: Modern built-in `Object.groupBy()` (ES2024+) — groups whole objects
const groupedDevs = Object.groupBy(developers, (dev) => dev.dept);
console.log(groupedDevs);
// { FE: [{ first: 'John', ... }], BE: [{ first: 'Jane', ... }, { first: 'James', ... }] }

// Pattern C: Index an array into a lookup map by `id` for O(1) access
const usersList = [
  { id: "john", name: "John Smith", age: 20 },
  { id: "ann", name: "Ann Smith", age: 24 },
  { id: "pete", name: "Pete Peterson", age: 31 }
];

const usersById = usersList.reduce((acc, curr) => {
  acc[curr.id] = curr;
  return acc;
}, {});
console.log(usersById);
// { john: { id: 'john', ... }, ann: { id: 'ann', ... }, pete: { id: 'pete', ... } }

// Pattern D: Aggregate / Average calculation across objects
const people = [
  { name: "John", age: 25 },
  { name: "Pete", age: 30 },
  { name: "Mary", age: 29 }
];
const averageAge = people.reduce((sum, person) => sum + person.age, 0) / people.length;
console.log(averageAge); // 28

// 12. CRITICAL DSA GOTCHAS WITH OBJECTS
/*
1. REFERENCE EQUALITY:
   - Two objects are NEVER equal unless they point to the exact same memory address:
     `{ a: 1 } === { a: 1 }` is FALSE!

2. INTEGER KEYS AUTO-SORT ASCENDING:
   - If you insert `{ 40: 1, 10: 3, 20: 2 }`, looping over it ALWAYS visits
     `"10"`, then `"20"`, then `"40"` (sorted ascending, NOT insertion order!).
   - If insertion order matters for numbers -> use `new Map()`.

3. ALL NON-SYMBOL KEYS BECOME STRINGS:
   - `obj[10]` and `obj["10"]` point to the exact same slot.
   - `Object.keys(freq)` returns `["10", "20", "40"]` (Strings, not Numbers!).

4. OBJECT SIZE:
   - Objects have NO `.length` or `.size` property (`obj.length` is `undefined`).
   - Count keys using `Object.keys(obj).length` (O(n) time) or a manual counter variable (O(1) time).
*/
