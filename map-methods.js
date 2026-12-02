// BASIC STRUCTURE OF JAVASCRIPT MAP (KEY-VALUE DATA STRUCTURE)

// WHAT IS A MAP?
// A built-in JavaScript collection that stores key-value pairs where:
// 1. KEYS CAN BE ANY DATA TYPE (numbers, strings, booleans, objects, arrays—unlike `{}` which turns all keys into strings!).
// 2. INSERTION ORDER IS STRICTLY PRESERVED (never auto-sorts numeric keys like `{}`).
// 3. FAST O(1) AVERAGE TIME for lookup, insertion, and deletion.

// 1. CREATING A MAP
// Empty Map
const userScores = new Map();
// Or initialized directly with an array of [key, value] pairs
const config = new Map([
  ["theme", "dark"],
  ["retries", 3]
]);

// 2. CORE MAP METHODS (CRUD OPERATIONS)
// A. .set(key, value) -> Add or update a key-value pair (returns the Map)
userScores.set(10, 3);        // Number key 10 -> value 3
userScores.set("10", 99);     // String key "10" -> kept SEPARATE from number 10!
userScores.set(true, "Active");

// B. .get(key) -> Retrieve value by key (returns `undefined` if key doesn't exist)
console.log(userScores.get(10));     // Output: 3
console.log(userScores.get("10"));   // Output: 99
console.log(userScores.get(500));    // Output: undefined

// C. .has(key) -> Check if a key exists (returns boolean `true` or `false`)
console.log(userScores.has(10));     // Output: true
console.log(userScores.has(999));    // Output: false

// D. .size -> Property (NOT a method!) that returns total number of entries
console.log(userScores.size);        // Output: 3

// E. .delete(key) -> Remove a single entry by key (returns true if deleted)
userScores.delete(true);

// F. .clear() -> Wipe out all entries from the Map
// userScores.clear();

// 3. LOOPING THROUGH A MAP
const freqMap = new Map([
  [10, 3],
  [20, 2],
  [40, 1]
]);

// Method 1: Destructure [key, value] directly with `for...of` (Most common in DSA)
for (const [key, value] of freqMap) {
  console.log(`${key} appears ${value} times`);
}

// Method 2: Loop over ONLY keys or ONLY values
for (const key of freqMap.keys()) {
  console.log("Key:", key);
}

for (const value of freqMap.values()) {
  console.log("Value:", value);
}

// 4. PRACTICAL DSA EXAMPLE: FREQUENCY COUNTER USING MAP
const numbers = [40, 10, 20, 10, 40, 10];
const counts = new Map();

for (let i = 0; i < numbers.length; i++) {
  const num = numbers[i];
  // Get existing count (or 0 if not present yet) and add 1
  counts.set(num, (counts.get(num) ?? 0) + 1);
}

// Notice: Prints 40 FIRST because Map preserves exact insertion order!
for (const [num, count] of counts) {
  console.log(`${num} -> ${count}`);
}
// Output:
// 40 -> 1
// 10 -> 3
// 20 -> 2

// OBJECTS / ARRAYS AS KEYS (Reference Equality Trap)
// Plain objects `{}` convert keys to "[object Object]", but `Map` tracks actual memory references.
const map = new Map();
const userA = { id: 1 };
map.set(userA, "Admin");
console.log(map.get(userA));      // "Admin" (same object reference)
console.log(map.get({ id: 1 }));  // undefined (different object in memory!)

// CONVERTING MAP BACK TO AN ARRAY (Spread Operator `[...]`)
// Useful when an interview problem asks you to return an array of keys, values, or pairs.
const freq = new Map([
  [10, 3],
  [20, 2]
]);
console.log([...freq]);          // [ [10, 3], [20, 2] ] (2D array of pairs)
console.log([...freq.keys()]);   // [ 10, 20 ]           (Quick way to get unique elements!)
console.log([...freq.values()]); // [ 3, 2 ]

// ARRAY DESTRUCTURING IN MAPS — HOW & WHY IT WORKS

// CORE RULE:
// Every single entry inside a JavaScript `Map` is stored as a 2-element array:
// `[key, value]`
//
// Because each item is a small array `[key, value]`, Array Destructuring lets
// you unpack both values directly instead of writing `entry[0]` and `entry[1]`.


const userMap = new Map([
  ["Aarav", 95],
  ["Riya", 88],
  ["Kabir", 91]
]);

// 1. INSIDE A `for...of` LOOP (MOST COMMON IN DSA)

// ❌ WITHOUT Destructuring (messy index access):
for (const entry of userMap) {
  console.log(entry[0], entry[1]);
}

// ✅ WITH Array Destructuring (clean & readable):
for (const [student, score] of userMap) {
  console.log(`${student} scored ${score}`);
}
// Output:
// Aarav scored 95
// Riya scored 88
// Kabir scored 91

// 2. SKIPPING KEY OR VALUE USING COMMA ( , )
// Need ONLY the values without calling `.values()`? Leave the first slot blank!
for (const [, score] of userMap) {
  console.log("Score only:", score);
}
// Output: 95, 88, 91

// 3. DESTRUCTURING SPECIFIC ENTRIES FROM `[...map]`
// Converting a Map with `[...userMap]` creates a 2D array:
// [ ["Aarav", 95], ["Riya", 88], ["Kabir", 91] ]

// Grab the 1st entry's key & value directly (nested array destructuring):
const [[firstName, firstScore], [secondName]] = [...userMap];

console.log(firstName, firstScore); // Output: Aarav 95
console.log(secondName);            // Output: Riya

// 4. DESTRUCTURING WHILE INITIALIZING A MAP (FROM OBJECTS)
// `Object.entries(obj)` returns `[key, value]` arrays — ready for `new Map()`!
const prices = { apple: 50, mango: 80 };
const priceMap = new Map(Object.entries(prices));

for (const [fruit, cost] of priceMap) {
  console.log(`${fruit}: ₹${cost}`);
}
// Output:
// apple: ₹50
// mango: ₹80

// 5. PRACTICAL DSA PATTERN: FIND MAX FREQUENCY ELEMENT IN A MAP
const freq = new Map([
  [10, 2],
  [20, 5],
  [30, 1]
]);

let maxNum = null;
let maxCount = 0;

// Destructure `[num, count]` on every iteration to compare cleanly
for (const [num, count] of freq) {
  if (count > maxCount) {
    maxCount = count;
    maxNum = num;
  }
}

console.log(`Most frequent: ${maxNum} (${maxCount} times)`);
// Output: Most frequent: 20 (5 times)

// MAP vs OBJECT: ITERATION & `NaN` AS A KEY

// A. WHY `for...in` DOES NOT ITERATE A `Map` (AND HOW TO ITERATE IT PROPERLY)
// - Plain Objects `{}` are NOT directly iterable with `for...of` (you need `Object.entries()`).
// - `Map` IS directly iterable (`Symbol.iterator`), preserving exact insertion order!
// - `for...in` fails silently on a `Map` because `for...in` only reads enumerable object
//   properties, whereas `Map` stores entries in an internal slot (`[[MapData]]`).

const myMap = new Map([
  ["name", "Altaf"],
  [10, "ten"],
  [true, "boolKey"]
]);

// ❌ TRAP: `for...in` does nothing on a Map!
for (const key in myMap) {
  console.log(key); // Never runs
}

// ✅ WAY 1: Direct `for...of` (defaults to `.entries()`, preserves insertion order)
for (const [key, value] of myMap) {
  console.log(key, value); // "name" "Altaf", then 10 "ten", then true "boolKey"
}

// ✅ WAY 2: `.keys()`, `.values()`, `.entries()`
for (const key of myMap.keys()) console.log(key);
for (const val of myMap.values()) console.log(val);

// ✅ WAY 3: `.forEach((value, key) => ...)` -> NOTE: `value` is 1st arg, `key` is 2nd!
myMap.forEach((value, key) => {
  console.log(`${key} => ${value}`);
});

// B. `NaN` AS A `Map` KEY (WHY IT WORKS DESPITE `NaN !== NaN`)
// - In regular JS (`===`), `NaN === NaN` is `false`.
// - `Map` uses the `SameValueZero` algorithm for key equality: identical to `===`,
//   EXCEPT `NaN` is treated as equal to `NaN` (and `-0` equals `+0`).
// - Unlike plain Objects (`obj[NaN]` converts key to string `"NaN"`), `Map` keeps
//   `NaN` as an actual number key without creating duplicates.

console.log(NaN === NaN); // false (standard JS trap)

const nanMap = new Map();
nanMap.set(NaN, "First value");
nanMap.set(NaN, "Updated value"); // Overwrites the same slot instead of adding a 2nd key!

console.log(nanMap.size);     // 1
console.log(nanMap.get(NaN)); // "Updated value"
console.log(nanMap.has(NaN)); // true

// QUICK SUMMARY CHEAT SHEET
/*
1. `for (const [k, v] of map)`  -> Unpacks each `[key, value]` pair automatically.
2. `for (const [, v] of map)`   -> Skips `key`, grabs only `value`.
3. `const [[k1, v1]] = [...map]` -> Unpacks the 1st entry directly from the Map.
4. Notice the brackets: Always `[ ]` (square brackets), NEVER `{ }`, because Map entries are positional arrays `[key, value]`, not objects!
*/
// MAP vs PLAIN OBJECT `{}` — WHEN TO USE WHICH IN DSA?
/*
1. KEY TYPES:
   - Object `{}` -> Converts all keys to Strings (`obj[10]` and `obj["10"]` collide!).
   - Map         -> Keeps exact types (`map.get(10)` !== `map.get("10")`).

2. KEY ORDER:
   - Object `{}` -> Auto-sorts integer keys ascending (e.g., 10 prints before 40).
   - Map         -> Strictly remembers insertion order (40 stays before 10).

3. SIZE CHECK:
   - Object `{}` -> Slow `Object.keys(obj).length` -> O(n) time.
   - Map         -> Instant `map.size` -> O(1) time.

4. PROTOTYPE SAFETY:
   - Object `{}` -> Has built-in keys like `"toString"` or `"constructor"` that can cause bugs.
   - Map         -> Completely clean; contains ONLY what you `.set()`.
*/
