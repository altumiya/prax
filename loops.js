// =========================================================================
// LOOPS AND CONTROL FLOW — PRACTICE
// =========================================================================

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

// while checks the condition before each iteration.
let index = 0;
while (index <= 10) {
  console.log(`value of index is ${index}`);
  index += 2;
}

// do...while executes its body at least once before checking the condition.
let score = 1;
do {
  console.log(`score is ${score}`);
  score++;
} while (score <= 10);

// Use braces for multi-statement loop bodies. A single unbraced statement
// is allowed, but it does not introduce its own block scope.
