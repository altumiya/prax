const numbers = [10, 20, 10, 30, 20, 10, 40];
let count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === numbers[0]) {
        count++;
    }
}

console.log(`the number 10 appears ${count} times in a row`);

const numbers = [10, 20, 10, 30, 20, 10, 40];

let count10 = 0;
let count20 = 0;
let count30 = 0;
let count40 = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 10) count10++;
    else if (numbers[i] === 20) count20++;
    else if (numbers[i] === 30) count30++;
    else if (numbers[i] === 40) count40++;
}

console.log(`the number 10 appears ${count10} times in a row`);
console.log(`the number 20 appears ${count20} times in a row`);
console.log(`the number 30 appears ${count30} times in a row`);
console.log(`the number 40 appears ${count40} times in a row`);

// optimise one 
// const numbers = [10, 20, 10, 30, 20, 10, 40];
// const counts = {};

// for (let i = 0; i < numbers.length; i++) {
//   const num = numbers[i];

//   if (counts[num]) {
//     counts[num]++; 
//   } else {
//     counts[num] = 1; 
//   }
// }

// for (const key in counts) {
//   console.log(`the number ${key} appears ${counts[key]} times`);
// } 

const numbers = [5, 10, 20, 5, 30, 10, 40, 5];
let duplicates = [];

for (let i = 0; i < numbers.length; i++) {
    let count = 0;

    for (let j = 0; j < numbers.length; j++) {
        if (numbers[i] === numbers[j]) {
            count++;
        }
    }

    if (count > 1 && !duplicates.includes(numbers[i])) {
        duplicates.push(numbers[i]);
    }
}

console.log(`the duplicate numbers are ${duplicates}`);

const numbers = [5, 10, 20, 5, 30, 10, 40];

let unique = [];
let nonunique = 0;

for (let i = 0; i < numbers.length; i++) {
    let count = 0;

    for (let j = 0; j < numbers.length; j++) {
        if (numbers[i] === numbers[j]) {
            count++;
        }
    }

    if (count === 1) {
        unique[nonunique] = numbers[i];
        nonunique++;
    }
}

console.log(unique);

const numbers = [100, 25, 100, 75, 90, 75, 60, 90, 90];

let maxcount = 0;
let mostrep = 0;

for (let i = 0; i < numbers.length; i++) {
    let count = 0;

    for (let j = 0; j < numbers.length; j++) {
        if (numbers[i] === numbers[j]) {
            count++;
        }
    }

    if (count > maxcount) {
        maxcount = count;
        mostrep = numbers[i];
    }
}

console.log(`the most repeated number is given array is ${mostrep}`);
// EXERCISE 1A: REVERSE AN ARRAY (NEW ARRAY)
const numbers1A = [10, 20, 30, 40, 50];
const reverse = [];
let revIndex = 0;

for (let i = numbers1A.length - 1; i >= 0; i--) {
  reverse[revIndex] = numbers1A[i];
  revIndex++;
}
console.log(reverse); // [50, 40, 30, 20, 10]

// EXERCISE 1B: REVERSE AN ARRAY (IN-PLACE TWO POINTERS)
const numbers1B = [10, 20, 30, 40, 50];

for (let left = 0, right = numbers1B.length - 1; left < right; left++, right--) {
  const temp = numbers1B[left];
  numbers1B[left] = numbers1B[right];
  numbers1B[right] = temp;
}

console.log(numbers1B); // [50, 40, 30, 20, 10]

// EXERCISE 2: MOVE ALL ZEROS TO THE END
const numbers2 = [0, 5, 0, 3, 8, 0, 2];
let writePos = 0;

for (let i = 0; i < numbers2.length; i++) {
  if (numbers2[i] !== 0) {
    numbers2[writePos] = numbers2[i];
    writePos++;
  }
}

for (let i = writePos; i < numbers2.length; i++) {
  numbers2[i] = 0;
}

console.log(numbers2); // [5, 3, 8, 2, 0, 0, 0]

// EXERCISE 3: SEPARATE EVEN AND ODD NUMBERS
const numbers3 = [12, 7, 9, 4, 6, 3, 8, 5];
const even = [];
const odd = [];
let evenIdx = 0;
let oddIdx = 0;

for (let i = 0; i < numbers3.length; i++) {
  if (numbers3[i] % 2 === 0) {
    even[evenIdx] = numbers3[i];
    evenIdx++;
  } else {
    odd[oddIdx] = numbers3[i];
    oddIdx++;
  }
}

console.log(even); // [12, 4, 6, 8]
console.log(odd);  // [7, 9, 3, 5]

// EXERCISE 4: RIGHT ROTATE ARRAY BY 1 POSITION
const numbers4 = [10, 20, 30, 40, 50];
const lastElem = numbers4[numbers4.length - 1];

for (let i = numbers4.length - 1; i > 0; i--) {
  numbers4[i] = numbers4[i - 1];
}

numbers4[0] = lastElem;

console.log(numbers4); // [50, 10, 20, 30, 40]

// EXERCISE 5: MOVE NEGATIVE NUMBERS TO THE BEGINNING (STABLE)
const numbers5 = [5, -2, 8, -7, 3, -1, 9, -4];
let negBoundary = 0;

for (let i = 0; i < numbers5.length; i++) {
  if (numbers5[i] < 0) {
    const currentNeg = numbers5[i];

    for (let j = i; j > negBoundary; j--) {
      numbers5[j] = numbers5[j - 1];
    }

    numbers5[negBoundary] = currentNeg;
    negBoundary++;
  }
}

console.log(numbers5); // [-2, -7, -1, -4, 5, 8, 3, 9]

// =========================================================================
// QUICK COMPLEXITY & CONCEPT CHEAT SHEET
// =========================================================================
/*
1. Reverse (New Array)  -> Time: O(n)  | Space: O(n) | Backward loop
2. Reverse (In-Place)   -> Time: O(n)  | Space: O(1) | Two Pointers + temp swap
3. Move Zeros           -> Time: O(n)  | Space: O(1) | Reader/Writer Pointer
4. Even / Odd Split     -> Time: O(n)  | Space: O(n) | Modulus (%) + Conditional
5. Right Rotate by 1    -> Time: O(n)  | Space: O(1) | Save last + Backward right-shift
6. Negatives to Front   -> Time: O(n²) | Space: O(1) | Stable Partitioning + Nested shift
*/

// PROBLEM 1: FIND DUPLICATE ELEMENTS (Nested Loops)
const numbers1 = [10, 20, 30, 10, 40, 20, 50, 30];
const doublenum = [];
let doubleIndex = 0;

for (let i = 0; i < numbers1.length; i++) {
  let isDuplicate = false;

  // Check if numbers1[i] appeared anywhere BEFORE index 'i'
  for (let j = 0; j < i; j++) {
    if (numbers1[i] === numbers1[j]) {
      isDuplicate = true;
      break;
    }
  }

  // If duplicate, verify it isn't already saved in 'doublenum'
  if (isDuplicate) {
    let alreadyAdded = false;
    for (let k = 0; k < doubleIndex; k++) {
      if (doublenum[k] === numbers1[i]) {
        alreadyAdded = true;
        break;
      }
    }
    if (!alreadyAdded) {
      doublenum[doubleIndex++] = numbers1[i];
    }
  }
}

console.log(doublenum); // Output: [ 10, 20, 30 ]

/*
WORKING & COMPLEXITY:
- Pointers: 'i' = current item | 'j' = scans past items | 'k' = checks saved duplicates.
- Flags: 'isDuplicate' confirms repeat; 'alreadyAdded' stops storing a triple-repeat twice; 'break' exits inner loop early on match.
- Time: O(n²) | Space: O(1) auxiliary.
*/


// PROBLEM 2: REMOVE DUPLICATES WITHOUT FILTER() (Object Lookup)
const numbers2 = [10, 20, 30, 10, 40, 20, 50, 30];
const seen = {};
const unique = [];
let index = 0;

for (let i = 0; i < numbers2.length; i++) {
  const num = numbers2[i];

  // Record 'num' only if it is not yet in the 'seen' register
  if (!seen[num]) {
    unique[index++] = num; // Inserts at current index, then increments
    seen[num] = true;
  }
}

console.log(unique); // Output: [ 10, 20, 30, 40, 50 ]

/*
WORKING & COMPLEXITY:
- 'seen' acts as an O(1) hash register (eliminates nested loops).
- Note: Use `seen[num] === undefined` if `0` can be an input value.
- Time: O(n) | Space: O(n).
*/


// PROBLEM 3: FIND THE SECOND-LARGEST DISTINCT NUMBER
const numbers3 = [100, 25, 100, 75, 90, 75, 60];
let largest = -Infinity;
let secondLargest = -Infinity;

for (let i = 0; i < numbers3.length; i++) {
  const current = numbers3[i];

  if (current > largest) {
    secondLargest = largest; // Demote old largest
    largest = current;       // Promote new largest
  } else if (current < largest && current > secondLargest) {
    secondLargest = current; // Update runner-up (strictly smaller than largest)
  }
}

console.log("Largest:", largest, "| Second Largest:", secondLargest);
// Output: Largest: 100 | Second Largest: 90

/*
WORKING & COMPLEXITY:
- Why `-Infinity`? Works safely even when all array numbers are negative.
- Why `current < largest`? Prevents duplicate maximums (like two 100s) from overwriting `secondLargest`.
- Edge Case: If all items are identical, `secondLargest` stays `-Infinity`.
- Time: O(n) | Space: O(1).
*/


// PROBLEM 4: FIND MISSING NUMBERS IN SORTED SEQUENCE
const numbers4 = [1, 2, 4, 6, 7, 10];
const missing = [];
let missingIndex = 0;

// Stop at length - 1 because we look ahead at numbers4[i + 1]
for (let i = 0; i < numbers4.length - 1; i++) {
  const current = numbers4[i];
  const next = numbers4[i + 1];

  // Fill every integer strictly between 'current' and 'next'
  for (let num = current + 1; num < next; num++) {
    missing[missingIndex++] = num;
  }
}

console.log(missing); // Output: [ 3, 5, 8, 9 ]

/*
WORKING & COMPLEXITY:
- Pattern: Adjacent Comparison. Checks gap between `current` and `next`.
- Example: Between 4 and 6, inner loop runs `num = 5` (5 < 6 true -> adds 5; 6 < 6 false -> stops).
- Assumes sorted, distinct input.
- Time: O(n + k) (k = missing count) | Space: O(k).
*/


// PROBLEM 5: FREQUENCY COUNTER (Visited Array)
const numbers5 = [10, 20, 10, 30, 20, 10, 40, 30, 30];
const visited = [];

for (let i = 0; i < numbers5.length; i++) {
  // Skip positions already counted in an earlier pass
  if (visited[i] === true) continue;

  let count = 1;

  // Count future matches and mark their positions as visited
  for (let j = i + 1; j < numbers5.length; j++) {
    if (numbers5[i] === numbers5[j]) {
      count++;
      visited[j] = true;
    }
  }

  const label = count === 1 ? "time" : "times";
  console.log(`${numbers5[i]} appears ${count} ${label}`);
}

/*
OUTPUT:
10 appears 3 times
20 appears 2 times
30 appears 3 times
40 appears 1 time

WORKING & COMPLEXITY:
- 'visited' tracks counted indexes; 'continue' skips already-processed indexes cleanly.
- 'j' starts at `i + 1` since `numbers5[i]` itself is already counted (`count = 1`).
- Time: O(n²) | Space: O(n).
*/


// =========================================================================
// DAY 8 CORE CONCEPTS & COMPLEXITY CHEAT SHEET
// =========================================================================
/*
1. Duplicate Finder   -> Time: O(n²)     | Space: O(1) | Nested loops + boolean flags + break
2. Remove Duplicates  -> Time: O(n)      | Space: O(n) | Object hash lookup (`seen[num]`)
3. 2nd Largest        -> Time: O(n)      | Space: O(1) | `-Infinity` + variable demotion
4. Missing Numbers    -> Time: O(n + k)  | Space: O(k) | Adjacent pair gap check (`i` vs `i+1`)
5. Frequency Counter  -> Time: O(n²)     | Space: O(n) | `visited[]` tracker + `continue`

MENTAL MODEL:
Loop = selects | Condition = decides | Variable/Object = remembers | Array = stores result.
*/
const numbers = [10, 20, 10, 30, 20, 40];
const unique = [];

// Outer loop: read each element from the original array
for (let i = 0; i < numbers.length; i++) {
    let duplicate = false;

    // Inner loop: check if current element already exists in unique[]
    for (let j = 0; j < unique.length; j++) {
        if (numbers[i] === unique[j]) {
            duplicate = true;
            break; // Stop checking once a duplicate is found
        }
    }

    // Add to unique[] only if no match was found
    if (!duplicate) {
        unique.push(numbers[i]);
    }
}

console.log(unique); // [10, 20, 30, 40]

const numbers = [10, 20, 10, 30, 20, 40, 30];
let index = 0; // Write pointer: tracks the position for the next unique element

// Outer loop: read each element from the array
for (let i = 0; i < numbers.length; i++) {
    let duplicate = false;

    // Inner loop: check only the unique elements collected so far (0 to index - 1)
    for (let j = 0; j < index; j++) {
        if (numbers[i] === numbers[j]) {
            duplicate = true;
            break; // Stop checking once a duplicate is found
        }
    }

    // Overwrite at 'index' and advance the write pointer if unique
    if (!duplicate) {
        numbers[index] = numbers[i];
        index++;
    }
}

// Trim leftover duplicate elements from the end
numbers.length = index;

console.log(numbers); // [10, 20, 30, 40]

// PROBLEM 1: First non-repeating element
const numbers1 = [10, 20, 30, 20, 10, 40, 50];

for (let i = 0; i < numbers1.length; i++) {
    let count = 1; // Start at 1 for the current element itself

    for (let j = 0; j < numbers1.length; j++) {
        // Skip self-comparison (i !== j) and count duplicates
        if (i !== j && numbers1[i] === numbers1[j]) {
            count++;
        }
    }

    if (count === 1) {
        console.log(numbers1[i]); // 30
        break; // Stop immediately after finding the first unique element
    }
}

// PROBLEM 2: All non-repeating elements
const numbers2 = [1, 2, 3, 4, 2, 1, 5, 3, 6, 4];

for (let i = 0; i < numbers2.length; i++) {
    let count = 1; // Reset counter for each element

    for (let j = 0; j < numbers2.length; j++) {
        if (i !== j && numbers2[i] === numbers2[j]) {
            count++;
        }
    }

    // No 'break' here so the loop keeps finding all unique elements
    if (count === 1) {
        console.log(numbers2[i]); // 5, 6
    }
}

const numbers = [5, 10, 5, 15, 10, 20, 0];
const target = 20;
const result = [];

for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    if (numbers[i] + numbers[j] === target) {
      result.push([numbers[i], numbers[j]]);
    }
  }
}

console.log(result);
// Output: [ [ 5, 15 ], [ 10, 10 ], [ 5, 15 ], [ 20, 0 ] ]

// dsa types questions 
// 1st is two pointers
// 1. Move all zeros to the end (Fast & Slow Pointers)
const numbers1 = [0, 5, 0, 10, 20, 0, 30];
let left1 = 0;

for (let right1 = 0; right1 < numbers1.length; right1++) {
  if (numbers1[right1] !== 0) {
    let current = numbers1[left1];
    numbers1[left1] = numbers1[right1];
    numbers1[right1] = current;
    left1++;
  }
}

console.log(numbers1); // [5, 10, 20, 30, 0, 0, 0]

// 2. Reverse an array (Opposite Direction Pointers)
const numbers2 = [10, 20, 30, 40, 50, 60];
let left2 = 0;
let right2 = numbers2.length - 1;

while (left2 < right2) {
  let current = numbers2[left2];
  numbers2[left2] = numbers2[right2];
  numbers2[right2] = current;
  left2++;
  right2--;
}

console.log(numbers2); // [60, 50, 40, 30, 20, 10]

// 3. Palindrome check
const numbers3 = [10, 20, 30, 20, 10];
let left3 = 0;
let right3 = numbers3.length - 1;
let palindrome = true;

while (left3 < right3) {
  if (numbers3[left3] !== numbers3[right3]) {
    palindrome = false;
    break;
  }
  left3++;
  right3--;
}

console.log(palindrome ? "Palindrome" : "Not a Palindrome"); // Palindrome

// 4. Two Sum in a sorted array
const numbers4 = [2, 4, 6, 8, 10, 12];
const target = 14;
let left4 = 0;
let right4 = numbers4.length - 1;
let result = [];

while (left4 < right4) {
  let sum = numbers4[left4] + numbers4[right4];

  if (sum === target) {
    result.push([numbers4[left4], numbers4[right4]]);
    left4++;
    right4--;
  } else if (sum < target) {
    left4++; // Need a larger sum
  } else {
    right4--; // Need a smaller sum
  }
}
console.log(result); // [[2, 12], [4, 10], [6, 8]]

// 1. Basic Frequency Counter — Time: O(n), Space: O(k)
const numbers = [2, 3, 2, 4, 3, 2, 5];
let frequency = {};

for (let i = 0; i < numbers.length; i++) {
  let num = numbers[i];

  // Increment count if seen before; otherwise initialize to 1
  if (frequency[num]) {
    frequency[num]++;
  } else {
    frequency[num] = 1;
  }
}
console.log(frequency); // { '2': 3, '3': 2, '4': 1, '5': 1 }

// 2. First Non-Repeating Element — Time: O(n), Space: O(k)
const arr1 = [4, 5, 1, 2, 1, 4, 5, 3];
let freq1 = {};

// Pass 1: Count all occurrences first
for (let i = 0; i < arr1.length; i++) {
  let num = arr1[i];
  if (freq1[num]) {
    freq1[num]++;
  } else {
    freq1[num] = 1;
  }
}

// Pass 2: Traverse original array to preserve order and stop at the first count of 1
for (let i = 0; i < arr1.length; i++) {
  if (freq1[arr1[i]] === 1) {
    console.log(arr1[i]); // 2
    break;
  }
}

// 3. First Repeating Element — Time: O(n), Space: O(k)
const arr2 = [10, 20, 30, 20, 40, 10];
let freq2 = {};
let firstRepeat;

// Single pass: stop immediately on the first duplicate encountered left to right
for (let i = 0; i < arr2.length; i++) {
  let num = arr2[i];

  if (freq2[num]) {
    firstRepeat = num;
    break;
  } else {
    freq2[num] = 1;
  }
}
console.log(firstRepeat); // 20

// 4. Second Most Frequent Element — Time: O(n), Space: O(k)
const arr3 = [2, 3, 2, 4, 3, 2, 5, 4, 4];
let freq3 = {};

// Pass 1: Count frequencies -> { '2': 3, '3': 2, '4': 3, '5': 1 }
for (let i = 0; i < arr3.length; i++) {
  let num = arr3[i];
  if (freq3[num]) {
    freq3[num]++;
  } else {
    freq3[num] = 1;
  }
}

// Pass 2: Track highest and second-highest distinct frequencies
let highest = 0;
let secondHighest = 0;
let highestKey;
let secondRepeat;

for (let key in freq3) {
  if (freq3[key] > highest) {
    // Demote previous highest to second-highest
    secondHighest = highest;
    secondRepeat = highestKey;

    highest = freq3[key];
    highestKey = key;
  } else if (freq3[key] > secondHighest && freq3[key] < highest) {
    secondHighest = freq3[key];
    secondRepeat = key;
  }
}
// Object keys are strings; convert back to a number if a match exists
console.log(secondRepeat !== undefined ? Number(secondRepeat) : undefined); // 3

// 1. Basic Fixed-Size Sliding Window — Time: O(n), Space: O(1)
{
  const numbers = [2, 1, 5, 1, 3, 2];
  const k = 3;
  let left = 0;
  let windowSum = 0;

  for (let right = 0; right < numbers.length; right++) {
    // Expand the window by adding the incoming right element
    windowSum += numbers[right];

    // Process once the window reaches size k (right - left + 1 counts elements)
    if (right - left + 1 === k) {
      console.log(windowSum); // 8, 7, 9, 6

      // Slide forward: remove outgoing left element and advance left
      windowSum -= numbers[left];
      left++;
    }
  }
}


// 2. Maximum Sum of k Consecutive Elements — Time: O(n), Space: O(1)
{
  const numbers = [2, 1, 5, 1, 3, 2];
  const k = 3;

  let left = 0;
  let windowSum = 0;
  let maxSum = -Infinity; // Works even if all elements are negative
  let start = 0;          // Tracks starting index of the best window

  for (let right = 0; right < numbers.length; right++) {
    windowSum += numbers[right];

    if (right - left + 1 === k) {
      if (windowSum > maxSum) {
        maxSum = windowSum;
        start = left;
      }

      windowSum -= numbers[left];
      left++;
    }
  }

  console.log(maxSum);                          // 9
  console.log(numbers.slice(start, start + k)); // [5, 1, 3]
}


// 3. Minimum Sum of k Consecutive Elements — Time: O(n), Space: O(1)
{
  const numbers = [4, 2, 1, 7, 3, 2];
  const k = 3;

  let left = 0;
  let windowSum = 0;
  let minSum = Infinity; // Ensures the first valid window replaces minSum

  for (let right = 0; right < numbers.length; right++) {
    windowSum += numbers[right];

    if (right - left + 1 === k) {
      if (windowSum < minSum) {
        minSum = windowSum;
      }

      windowSum -= numbers[left];
      left++;
    }
  }

  console.log(minSum); // 7
}

// 4. Average of Every k-Sized Window — Time: O(n), Space: O(n) for output
{
  const numbers = [2, 4, 6, 8, 10];
  const k = 2;

  let left = 0;
  let windowSum = 0;
  let averages = [];

  for (let right = 0; right < numbers.length; right++) {
    windowSum += numbers[right];

    if (right - left + 1 === k) {
      averages.push(windowSum / k); // Average = windowSum / k

      windowSum -= numbers[left];
      left++;
    }
  }

  console.log(averages); // [3, 5, 7, 9]
}

// DAY 15 – VARIABLE SIZE SLIDING WINDOW
// right -> expands window | left -> shrinks window
// while -> restores validity | length = right - left + 1
// Time: O(n) | Space: O(1) or O(k) for frequency map

// 1. MINIMUM SUBARRAY SUM >= TARGET
// Shrink while valid to find shortest length
function minSubarraySum(numbers, target) {
  let left = 0;
  let windowSum = 0;
  let minLength = numbers.length + 1;

  for (let right = 0; right < numbers.length; right++) {
    windowSum += numbers[right];

    while (windowSum >= target) {
      let currentLength = right - left + 1;
      if (currentLength < minLength) minLength = currentLength;

      windowSum -= numbers[left];
      left++;
    }
  }

  return minLength > numbers.length ? 0 : minLength;
}
console.log(minSubarraySum([2, 1, 5, 1, 3, 2], 7)); // 3

// 2. LONGEST SUBARRAY SUM <= TARGET
// Shrink when violated (windowSum > target)
function maxSubarraySum(numbers, target) {
  let left = 0;
  let windowSum = 0;
  let maxLength = 0;

  for (let right = 0; right < numbers.length; right++) {
    windowSum += numbers[right];

    while (windowSum > target) {
      windowSum -= numbers[left];
      left++;
    }

    let currentLength = right - left + 1;
    if (currentLength > maxLength) maxLength = currentLength;
  }

  return maxLength;
}
console.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 7)); // 3

// 3. LONGEST SUBSTRING WITHOUT DUPLICATES
// Shrink when duplicate frequency > 1
function longestUniqueSubstring(str) {
  let left = 0;
  let maxLength = 0;
  const charCount = {};

  for (let right = 0; right < str.length; right++) {
    let char = str[right];
    charCount[char] = (charCount[char] || 0) + 1;

    while (charCount[char] > 1) {
      charCount[str[left]]--;
      left++;
    }

    let currentLength = right - left + 1;
    if (currentLength > maxLength) maxLength = currentLength;
  }

  return maxLength;
}
console.log(longestUniqueSubstring("abcabcbb")); // 3

// 4. MAXIMUM CONSECUTIVE ONES III (AT MOST K FLIPS)
// Shrink when zeroCount > k
function maxConsecutiveOnes(numbers, k) {
  let left = 0;
  let zeroCount = 0;
  let maxLength = 0;

  for (let right = 0; right < numbers.length; right++) {
    if (numbers[right] === 0) zeroCount++;

    while (zeroCount > k) {
      if (numbers[left] === 0) zeroCount--;
      left++;
    }

    let currentLength = right - left + 1;
    if (currentLength > maxLength) maxLength = currentLength;
  }

  return maxLength;
}
console.log(maxConsecutiveOnes([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2)); // 6

// DAY 16: PREFIX SUM + HASH MAP

// 1. Build Prefix Sum — O(n) Time, O(n) Space
{
  const numbers = [2, 4, 6, 8, 10];
  const prefix = [];
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
    prefix[i] = sum;
  }

  console.log(prefix); // [2, 6, 12, 20, 30]
}

// 2. Prefix Sum with Initial Zero — O(n) Time, O(n) Space
{
  const numbers = [2, 4, 6, 8];
  const prefix = [0];

  for (let i = 0; i < numbers.length; i++) {
    prefix[i + 1] = prefix[i] + numbers[i];
  }

  console.log(prefix); // [0, 2, 6, 12, 20]
}

// 3. Single Range Sum Query — O(n) Build, O(1) Query
{
  const numbers = [2, 4, 6, 8, 10];
  const left = 1;
  const right = 3;
  const prefix = [0];

  for (let i = 0; i < numbers.length; i++) {
    prefix[i + 1] = prefix[i] + numbers[i];
  }

  const sum = prefix[right + 1] - prefix[left];
  console.log(sum); // 18
}

// 4. Multiple Range Sum Queries — O(n + q) Time, O(n) Space
{
  const numbers = [1, 2, 3, 4, 5];
  const queries = [
    [0, 2],
    [1, 3],
    [2, 4]
  ];
  const prefix = [0];

  for (let i = 0; i < numbers.length; i++) {
    prefix[i + 1] = prefix[i] + numbers[i];
  }

  for (let i = 0; i < queries.length; i++) {
    const left = queries[i][0];
    const right = queries[i][1];
    console.log(prefix[right + 1] - prefix[left]); // 6, 9, 12
  }
}

// 5. Equilibrium Index (leftSum === rightSum) — O(n) Time, O(n) Space
{
  const numbers = [1, 3, 5, 2, 2];
  const prefix = [0];

  for (let i = 0; i < numbers.length; i++) {
    prefix[i + 1] = prefix[i] + numbers[i];
  }

  const totalSum = prefix[numbers.length];
  let equilibriumIndex = -1;

  for (let i = 0; i < numbers.length; i++) {
    const leftSum = prefix[i];
    const rightSum = totalSum - prefix[i + 1];

    if (leftSum === rightSum) {
      equilibriumIndex = i;
      break;
    }
  }

  console.log(equilibriumIndex); // 2
}

// 6. Subarray Sum Equals K (Brute Force) — O(n²) Time, O(n) Space
{
  const numbers = [1, 2, 3, 4, 5];
  const k = 9;
  const prefix = [0];

  for (let i = 0; i < numbers.length; i++) {
    prefix[i + 1] = prefix[i] + numbers[i];
  }

  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i; j < numbers.length; j++) {
      if (prefix[j + 1] - prefix[i] === k) {
        count++;
      }
    }
  }

  console.log(count); // 2
}

// 7. Subarray Sum Equals K (Optimized) — O(n) Time, O(n) Space
{
  const numbers = [1, 2, 3, 4, 5];
  const k = 9;
  let sum = 0;
  let count = 0;
  const frequency = { 0: 1 }; // Handles subarrays starting at index 0

  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
    const required = sum - k;

    if (frequency[required] !== undefined) {
      count += frequency[required];
    }

    frequency[sum] = (frequency[sum] || 0) + 1;
  }

  console.log(count); // 2
}
