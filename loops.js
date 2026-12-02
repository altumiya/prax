// BASIC STRUCTURE OF A FOR LOOP IN JAVASCRIPT

// SYNTAX:
// for (initialization; condition; update) {
//   // Code block to repeat while condition is true
// }

// 1. SIMPLE COUNTING EXAMPLE (1 to 5)
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
// Output: 1, 2, 3, 4, 5

// 2. HOW EACH PART WORKS STEP-BY-STEP (EXECUTION ORDER)
// Step 1 -> INITIALIZATION (`let i = 1`):
//           Runs ONLY ONCE at the very start to create the counter variable.
//
// Step 2 -> CONDITION (`i <= 5`):
//           Checked BEFORE every single iteration.
//           - If TRUE  -> runs the code inside { }.
//           - If FALSE -> stops and exits the loop immediately.
//
// Step 3 -> LOOP BODY (`console.log(i)`):
//           The actual task that executes on each pass.
//
// Step 4 -> UPDATE (`i++`):
//           Runs AFTER the loop body finishes, then jumps back to Step 2 (Condition).


// 3. LOOPING THROUGH AN ARRAY (MOST COMMON DSA USE CASE)
const fruits = ["Apple", "Banana", "Mango"];

// Forward Traversal (0 to length - 1)
for (let i = 0; i < fruits.length; i++) {
  console.log(`Index ${i}: ${fruits[i]}`);
}

// Backward Traversal (length - 1 down to 0)
for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(`Reverse Index ${i}: ${fruits[i]}`);
}


// 4. COMMON TRAPS TO AVOID
// - Always use `let` (not `const`, because `i` must change on every update).
// - Use `i < arr.length` (not `<=`), because the last valid index is `length - 1`.
// - Never write a condition that stays true forever (e.g., `i >= 0` with `i++`) -> Infinite Loop!

for (let i = 0; i <= 10; i++) {
  let element = i
  if(i===5){
    console.log("5 is best number")
  }else{
    console.log(i)
  }
  //console.log(element) give 2 fives and one without string
}

// Nested loops: the inner loop completes for each outer-loop iteration.
for (let outer = 1; outer <= 10; outer++) {
  console.log(`outer value: ${outer}`);
  for (let inner = 1; inner <= 10; inner++) {
    console.log(`${outer} * ${inner} = ${outer * inner}`);
  }
}

// continue skips only the current iteration; the loop keeps running.
for (let value = 1; value <= 20; value++) {
  if (value === 5) {
    console.log("Detected 5; skipping it");
    continue;
  }
  console.log(`value is ${value}`);
}

// break exits the nearest loop as soon as the target is found.
const searchValues = [10, 20, 99, 40, 50];
for (let index = 0; index < searchValues.length; index++) {
  if (searchValues[index] === 99) {
    console.log("Found 99; stopping early");
    break;
  }
}

// 1. WHILE LOOP (Entry-Controlled Loop)
// SYNTAX:
// initialization;
// while (condition) {
//   // Code block to repeat while condition is true
//   update;
// }

let i = 1;               // 1. Initialization (outside the loop)
while (i <= 5) {         // 2. Condition checked BEFORE running the body
  console.log(i);        // 3. Loop body
  i++;                   // 4. Update (CRITICAL: forgetting this causes an infinite loop!)
}
// Output: 1, 2, 3, 4, 5

// while checks the condition before each iteration.
let index = 0;
while (index <= 10) {
  console.log(`value of index is ${index}`);
  index += 2;
}

// 2. DO...WHILE LOOP (Exit-Controlled Loop)
// SYNTAX:
// initialization;
// do {
//   // Code block (runs AT LEAST ONCE even if condition is false!)
//   update;
// } while (condition);

let num = 10;            // 1. Initialization
do {
  console.log(num);      // 2. Body executes FIRST (prints 10 even though 10 <= 5 is false!)
  num++;                 // 3. Update
} while (num <= 5);      // 4. Condition checked AFTER the body runs (note the ';' at the end)
// Output: 10

// do...while executes its body at least once before checking the condition.
let score = 1;
do {
  console.log(`score is ${score}`);
  score++;
} while (score <= 10);

// Use braces for multi-statement loop bodies. A single unbraced statement
// is allowed, but it does not introduce its own block scope.

// 3. KEY DIFFERENCE & WHEN TO USE WHICH IN DSA
// - while loop:
//   Checks condition FIRST. If false at the start, body runs 0 times.
//   Use when you don't know the exact number of iterations beforehand
//   (e.g., Two Pointers `while (left < right)` or dividing a number `while (n > 0)`).
//
// - do...while loop:
//   Checks condition LAST. Guaranteed to execute AT LEAST 1 time.
//   Use for menus, retry prompts, or input validation where the action must happen once first.

// JAVASCRIPT LOOPS MASTER CHEAT SHEET (WHEN TO USE WHICH LOOP + EXAMPLES)

// 1. FOR LOOP -> "I KNOW THE EXACT START, END, AND STEP"
// BEST FOR:
// - Traversing arrays by index (forward: `i++`, backward: `i--`, or skipping: `i += 2`)
// - Running a task an exact number of times (`N` times)
// - Nested comparisons (`i` and `j` pointers)

const arr = [10, 20, 30, 40];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]); // Full control over index 'i'
}


// 2. WHILE LOOP -> "REPEAT UNTIL A CONDITION CHANGES (UNKNOWN STEPS)"
// BEST FOR:
// - Two Pointers moving inward (`while (left < right)`)
// - Digit extraction / math division (`while (num > 0)`)
// - Searching until a target is found when step size isn't fixed

let num = 1234;
let digits = 0;
while (num > 0) {
  num = (num - (num % 10)) / 10; // Remove last digit without Math.floor
  digits++;
}
console.log("Total digits:", digits); // 4

// 3. DO...WHILE LOOP -> "RUN AT LEAST ONCE, THEN CHECK CONDITION"
// BEST FOR:
// - User input / password retry prompts
// - Menu-driven programs where the menu must show at least 1 time
// - Executing an action once before testing if it needs to repeat

let attempts = 0;
let isValid = false;
do {
  attempts++;
  console.log(`Attempt #${attempts}: Checking connection...`);
  if (attempts === 2) isValid = true; // Simulate success on 2nd try
} while (!isValid && attempts < 3);


// 4. FOR...OF LOOP -> "GIVE ME THE VALUES DIRECTLY (NO INDEX NEEDED)"
// BEST FOR:
// - Reading every value in an Array or String cleanly when you DON'T need the index
// - Cleaner than a standard `for` loop for simple read-only scans
// - NOTE: Does NOT work on plain objects `{}`!

const scores = [85, 92, 78];
for (const score of scores) {
  console.log(score); // Prints 85, 92, 78 directly (no `scores[i]` needed)
}

let strarr = "hello world";
for (const [i, char] of Array.from(strarr).entries()) {
  console.log(`char ${char} is at ${i} index`);
}
/*
HOW THIS WORKS UNDER THE HOOD (STEP-BY-STEP):

1. Array.from(strarr):
   - A string ("hello world") does NOT have a built-in `.entries()` method.
   - `Array.from()` converts the string into a real array of 11 single characters:
     ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"]

2. .entries():
   - Creates an Iterator that pairs every index with its value as a small 2-item array:
     [0, "h"], [1, "e"], [2, "l"], [3, "l"], [4, "o"], [5, " "], ...

3. const [i, char] (Array Destructuring):
   - Unpacks each pair directly into two variables on every iteration:
     - `i`    gets the first item (the index: 0, 1, 2...)
     - `char` gets the second item (the character: "h", "e", "l"...)
   - `const` works here because JavaScript creates a fresh variable binding for every loop iteration.

4. for...of:
   - Pulls each `[i, char]` pair one by one from the `.entries()` iterator until the end.
*/

// 5. FOR...IN LOOP -> "GIVE ME THE KEYS OF AN OBJECT"
// BEST FOR:
// - Looping through keys/properties of a plain Object `{}` (like frequency maps!)
// - AVOID ON ARRAYS: Keys come back as strings ("0", "1") and order isn't guaranteed for DSA.

const freqMap = { 10: 3, 20: 2, 40: 1 };
for (const key in freqMap) {
  console.log(`Number ${key} appeared ${freqMap[key]} times`);
}


// ULTIMATE DECISION CHEAT CODE (WHICH LOOP SHOULD I PICK?)
/*
1. Need the INDEX (`i`), going BACKWARDS, or modifying array IN-PLACE?
   --> Use `for` loop.

2. Using TWO POINTERS (`left` & `right`) or dividing a number until it hits 0?
   --> Use `while` loop.

3. Must execute the code AT LEAST ONCE before checking the condition?
   --> Use `do...while` loop.

4. Only reading VALUES from an Array/String and don't care about index?
   --> Use `for...of` loop.

5. Reading KEYS from an Object `{}` (e.g., hash map / frequency counter)?
   --> Use `for...in` loop.
*/

// GOLDEN RULES TO PREVENT LOOP BUGS
/*
- INFINITE LOOP TRAP: In `while` and `do...while`, ALWAYS update your condition variable inside the body.
- OFF-BY-ONE TRAP: Arrays start at `0` and end at `length - 1` -> always use `i < arr.length` (never `<=`).
- `break`    -> Kills the entire loop immediately.
- `continue` -> Skips ONLY the current iteration and jumps to the next one.
*/
