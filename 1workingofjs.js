// JAVASCRIPT EXECUTION CONTEXT & CALL STACK (STEP-BY-STEP)

let val1 = 10;
let val2 = 5;
function addnum(num1, num2) {
  let total = num1 + num2;
  return total;
}
let result1 = addnum(val1, val2);
let result2 = addnum(10, 2);
console.log(result1);
console.log(result2);

// PART 1: HOW JS RUNS YOUR CODE (2 PHASES)

// STEP 1: GLOBAL EXECUTION CONTEXT (GEC) IS CREATED
// - First, JS creates a Global Execution Context and assigns 'this' (window in browser, {} in Node).

// STEP 2: MEMORY CREATION PHASE (Setup Phase - JS scans code & reserves space)
// - val1    -> uninitialized / undefined (for var)
// - val2    -> uninitialized / undefined (for var)
// - addnum  -> FULL FUNCTION DEFINITION stored in memory { let total = ... }
// - result1 -> uninitialized / undefined (for var)
// - result2 -> uninitialized / undefined (for var)
// (Note: With 'let', variables stay in Temporal Dead Zone until their line runs; with 'var', they start as 'undefined'.)

// STEP 3: EXECUTION PHASE (JS runs code line-by-line & fills actual values)
// - Line 1: val1 = 10
// - Line 2: val2 = 5
// - Line 3-6: addnum is skipped (already stored in Memory Phase!)
// - Line 7: result1 = addnum(val1, val2) -> Function is called!
//           JS creates a BRAND NEW Mini Box: [New Variable Environment + Execution Thread]
//           Inside addnum's Memory Phase:
//             num1  -> undefined
//             num2  -> undefined
//             total -> undefined
//           Inside addnum's Execution Phase:
//             num1  = 10 (from val1)
//             num2  = 5  (from val2)
//             total = 15
//             return total -> sends 15 back to Global Context!
//           *** IMPORTANT: Once 'return' finishes, this Mini Box is DELETED from memory! ***
//           result1 = 15
//
// - Line 8: result2 = addnum(10, 2) -> Another function call!
//           JS creates ANOTHER Mini Box (Memory Phase -> Execution Phase):
//             num1 = 10, num2 = 2, total = 12 -> returns 12 -> Mini Box DELETED!
//           result2 = 12
//
// - Line 9:  console.log(result1) -> Prints 15
// - Line 10: console.log(result2) -> Prints 12

// PART 2: CALL STACK & LIFO (HOW JS TRACKS WHICH FUNCTION IS RUNNING)

// Visual of the Call Stack during execution:
//
// |                |      |  addnum(10,5)  |      |                |      |  addnum(10,2)  |      |                |
// |                |  ->  |----------------|  ->  |                |  ->  |----------------|  ->  |                |
// | Global Context |      | Global Context |      | Global Context |      | Global Context |      | Global Context |
//  ----------------        ----------------        ----------------        ----------------        ----------------
//   1. Program starts      2. addnum pushed on    3. addnum finishes      4. Second call pushed   5. Finishes & popped
//                             top & runs             & popped off            on top & runs           (Then Global pops)


// ONE-LINE DEFINITIONS (QUICK REVISION)

// Execution Context: The environment/box where JavaScript code is evaluated and executed.
// Memory Phase: The first pass where JS allocates memory to all variables (undefined) and functions (full definition).
// Execution Phase: The second pass where JS runs code line-by-line, assigns real values, and executes functions.
// Call Stack: A stack data structure that keeps track of which execution context is currently running.
// LIFO (Last In, First Out): The rule where the last function pushed onto the Call Stack is the first one to finish and pop off.

// 4 IMPORTANT ADDITIONS TO COMPLETE EXECUTION CONTEXT & CALL STACK

// 1. NESTED FUNCTION CALLS (True LIFO in Action)
// What happens when Function A calls Function B? B sits ON TOP of A in the Call Stack!
function one() {
  two(); // Pushes two() on top of one()
  console.log("One finished");
}
function two() {
  console.log("Two finished"); // Finishes FIRST (Last In, First Out!)
}
one();

// Call Stack Order:
// [ two() ]   <-- Last In -> Pops FIRST ("Two finished")
// [ one() ]   <-- Pops SECOND ("One finished")
// [ Global ]  <-- Pops LAST


// 2. SINGLE-THREADED & SYNCHRONOUS
// JavaScript has only ONE Call Stack, so it can execute only ONE line/function at a time,
// in strict top-to-bottom order (Synchronous Single-Threaded language).


// 3. STACK OVERFLOW (When Call Stack Runs Out of Space)
// If a function calls itself endlessly without a stop condition (infinite recursion),
// the Call Stack fills up and crashes with: "RangeError: Maximum call stack size exceeded".
function crashMe() {
  // crashMe(); // ❌ Never stops pushing onto the Call Stack -> Stack Overflow!
}


// 4. 'var' vs 'let/const' IN MEMORY PHASE (Hoisting + Temporal Dead Zone)
// - 'var'   -> Initialized as 'undefined' in Memory Phase (usable early, gives undefined).
// - 'let'   -> Allocated memory in Memory Phase, but stays "uninitialized" in the
//              Temporal Dead Zone (TDZ) until its declaration line runs (gives ReferenceError if accessed early).
