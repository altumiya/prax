// =========================================================================
// CONTROL FLOW IN JAVASCRIPT — SUPPLEMENTAL PRACTICE NOTES
// =========================================================================
// JavaScript normally executes top-to-bottom. Control-flow statements choose
// which statements run, repeat, or are skipped. These examples use a block so
// their names do not collide with declarations in other practice files.

{
  // 1. IF / ELSE IF / ELSE: use conditions for ranges or compound decisions.
  const balanceExample = 1000;
  if (balanceExample < 500) {
    console.log("Low balance");
  } else if (balanceExample < 900) {
    console.log("Moderate balance");
  } else {
    console.log("Good balance");
  }

  // Use strict comparisons by default: === and !== compare type and value.
  // == and != allow coercion and should be used only intentionally.

  // 2. LOGICAL OPERATORS: && requires both conditions; || requires one;
  // ! negates a condition. They short-circuit and return operand values.
  const isLoggedInExample = true;
  const hasDebitCardExample = true;
  const googleLoginExample = false;
  const emailLoginExample = true;
  if (isLoggedInExample && hasDebitCardExample) console.log("Allow shopping");
  if (googleLoginExample || emailLoginExample) console.log("User authenticated");
  if (!googleLoginExample) console.log("Did not use Google");

  // 3. SWITCH: clear when comparing one expression against exact values.
  // `break` prevents fall-through into the next case.
  const monthExample = 3;
  switch (monthExample) {
    case 1:
      console.log("January");
      break;
    case 2:
      console.log("February");
      break;
    case 3:
      console.log("March");
      break;
    default:
      console.log("Invalid month");
  }
  // Use switch for readability when it fits; engine optimizations are
  // implementation-dependent and should not be assumed.

  // 4. TRUTHY / FALSY: the falsy values are false, 0, -0, 0n, "", null,
  // undefined, and NaN. All other values are truthy, including [], {}, "0",
  // "false", and " ". Check collection emptiness explicitly:
  const emailListExample = [];
  if (emailListExample.length === 0) console.log("Array is empty");
  const emptyObjectExample = {};
  if (Object.keys(emptyObjectExample).length === 0) console.log("Object is empty");

  // 5. NULLISH COALESCING: only null and undefined trigger the fallback.
  const nullishNullExample = null ?? 10;
  const nullishUndefinedExample = undefined ?? 15;
  const nullishZeroExample = 0 ?? 20;
  const nullishChainExample = null ?? 10 ?? 25;
  console.log(nullishNullExample, nullishUndefinedExample, nullishZeroExample, nullishChainExample);

  const scoreExample = 0;
  const bioExample = "";
  console.log(scoreExample || 100); // 100: || replaces any falsy value
  console.log(scoreExample ?? 100); // 0: ?? preserves valid zero
  console.log(bioExample || "No bio"); // "No bio"
  console.log(bioExample ?? "No bio"); // ""

  const primaryServerExample = null;
  const backupServerExample = undefined;
  const localServerExample = "127.0.0.1";
  console.log(primaryServerExample ?? backupServerExample ?? localServerExample);

  function fallbackExample() {
    console.log("Fallback executed");
    return "Fallback";
  }
  const cachedDataExample = "Fast Data";
  const finalDataExample = cachedDataExample ?? fallbackExample();
  console.log(finalDataExample); // fallbackExample is not called

  // Parentheses are required when mixing ?? directly with || or &&.
  const nullishMixExample = (null || undefined) ?? "Hello";
  console.log(nullishMixExample);

  // 6. TERNARY: concise expression form for choosing one of two values.
  const teaPriceExample = 100;
  const teaPriceLabelExample = teaPriceExample <= 80 ? "Affordable" : "Expensive";
  console.log(teaPriceLabelExample);

  // 7. BREAK / CONTINUE: break exits the nearest loop; continue skips the
  // current iteration and proceeds to the next one.
  const searchNumbersExample = [10, 20, 99, 40, 50];
  for (let index = 0; index < searchNumbersExample.length; index++) {
    if (searchNumbersExample[index] === 99) {
      console.log("Found 99; stop searching");
      break;
    }
  }
  for (let index = 1; index <= 5; index++) {
    if (index === 3) continue;
    console.log("Continue example:", index); // 1, 2, 4, 5
  }

  // 8. BLOCKS AND ARROW RETURNS:
  // Braces in if/loops/functions create statement blocks. A single-statement
  // if may omit braces, but that does NOT create a separate lexical scope.
  const passingScoreExample = 100;
  if (passingScoreExample > 50) console.log("Pass");
  if (passingScoreExample > 50) {
    const bonusExample = 20; // block-scoped; not accessible outside this block
    console.log(passingScoreExample + bonusExample);
  }

  // Concise arrow bodies implicitly return their expression.
  const addExample = (first, second) => first + second;
  const getUserExample = () => ({ name: "Sam" }); // parentheses clarify object
  // A block-bodied arrow needs an explicit return when returning a value.
  const multiplyExample = (first, second) => {
    const product = first * second;
    return product;
  };
  console.log(addExample(2, 3), getUserExample(), multiplyExample(2, 3));

  // RULE OF THUMB:
  // if/else: ranges or multiple conditions; switch: one value vs exact cases;
  // break: exit a loop/switch; continue: skip one loop iteration;
  // ?? defaults only null/undefined; || defaults every falsy value.
}
// =========================================================================
// IMPLICIT vs. EXPLICIT SCOPE (BLOCK & RETURN) IN JAVASCRIPT
// =========================================================================

// 1. IMPLICIT SCOPE / RETURN (No curly braces { } needed)
// - HOW: Used in single-line 'if' statements or arrow functions without { }.
// - JS automatically treats the single expression right after it as its scope/return.
const score = 100;
if (score > 50) console.log("Pass"); // Implicit block (only runs this 1 line)

const add = (a, b) => a + b;         // Implicit return (automatically returns a + b)
const getUser = () => ({ name: "Sam" }); // Wrap objects in () so JS doesn't confuse {} with a block!


// 2. EXPLICIT SCOPE / RETURN (Uses curly braces { })
// - HOW: Whenever you open { }, you create an explicit block scope.
// - Inside { }, variables (let/const) stay trapped, and functions MUST use the 'return' keyword.
if (score > 50) {
  const bonus = 20;                  // Trapped inside this explicit block
  console.log(score + bonus);        // 120
}

const multiply = (a, b) => {
  const result = a * b;              // Multi-line logic requires { }
  return result;                     // Explicit 'return' is mandatory once { } is opened!
};


// =========================================================================
// WHY & WHEN TO USE WHICH?
// =========================================================================
// - USE IMPLICIT: For clean, one-line callbacks (e.g., nums.map(n => n * 2)) 
//   where extra braces and 'return' add unnecessary clutter.
// - USE EXPLICIT: Whenever you have 2+ lines of logic, need local variables 
//   isolated to that block, or want clearer readability in complex conditions.
