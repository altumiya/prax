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
