// `.forEach()` IN JAVASCRIPT — SIMPLE EXPLANATION & EXAMPLES
// WHAT IS `.forEach()`?
// - A built-in method used to loop through every item in an Array (or Map/Set)
//   and run a callback function once for each item.
// - It ALWAYS returns `undefined` (use `.map()` instead if you want a new array).
// - You CANNOT stop or exit early with `break` or `continue` (use a `for...of` loop for that)
// WHEN TO USE `.forEach()`:
// Use `.forEach()` when you want to perform a side effect (like logging, updating the DOM, 
// or pushing to an external array) on every item without needing a new array returned or early `break`/`continue` control.
// EXAMPLE 1: Basic Array Loop (Value & Index)
const fruits = ["Apple", "Banana", "Mango"];

fruits.forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});
// Output:
// 0: Apple
// 1: Banana
// 2: Mango

// EXAMPLE 2: Looping Through an Array of Objects
const users = [
  { name: "Altaf", city: "Mumbai" },
  { name: "Riya", city: "Pune" }
];

users.forEach((user) => {
  console.log(`${user.name} lives in ${user.city}`);
});
// Output:
// Altaf lives in Mumbai
// Riya lives in Pune

// EXAMPLE 3: Looping Through an Object (using `Object.entries()`)
// Plain objects `{}` don't have `.forEach()` directly, so convert them first:
const scores = { math: 90, science: 85 };

Object.entries(scores).forEach(([subject, marks]) => {
  console.log(`${subject}: ${marks}`);
});
// Output:
// math: 90
// science: 85

// `.forEach()` passes up to 3 arguments into your callback function in exact order:
// 1. `item`  (currentValue) -> The current element being processed
// 2. `index` (optional)     -> The 0-based position of the current element
// 3. `array` (optional)     -> The original array `.forEach()` was called on

const prices = [100, 200, 300];
// EXAMPLE 1: Inspecting All 3 Parameters
prices.forEach((item, index, array) => {
  console.log(`Item: ${item} | Index: ${index} | Full Array: [${array}]`);
});
// Output:
// Item: 100 | Index: 0 | Full Array: [100,200,300]
// Item: 200 | Index: 1 | Full Array: [100,200,300]
// Item: 300 | Index: 2 | Full Array: [100,200,300]

// EXAMPLE 2: Why is the 3rd Parameter (`array`) Useful?
// 1. Comparing the current item with neighbors (`array[index + 1]` or `array[index - 1]`)
// 2. Mutating the original array in-place when chaining methods (where you didn't save a variable)

[10, 20, 30].forEach((num, index, arr) => {
  const next = arr[index + 1];
  console.log(`${num} -> next is ${next ?? "none"}`);
});
// Output:
// 10 -> next is 20
// 20 -> next is 30
// 30 -> next is none

const mynums = [1,2,3,4,5,6,7,8,9]
const nums = []
mynums.forEach((num)=>{
    if (num>4){
    nums.push(num)
    }
})
console.log(nums)

// filter method
// 1. BASIC STRUCTURE (SYNTAX)
// const newArray = array.filter((item, index, array) => {
//   return condition; // Must return true (keep item) or false (skip item)
// });
//
// Shorthand (implicit return with arrow function):
// const newArray = array.filter((item) => item > 10);

const numbers = [5, 12, 8, 20, 3];

// Keep only numbers greater than 10
const bigNumbers = numbers.filter((num) => num > 10);
console.log(bigNumbers); // [12, 20]
console.log(numbers);    // [5, 12, 8, 20, 3] (Original array is NOT modified!)

// 2. WHY USE `.filter()` INSTEAD OF `.forEach()`?
// `.forEach()` always returns `undefined`. To filter with `.forEach()`, you are
// forced to manually create an empty array outside and `.push()` into it.
// `.filter()` handles array creation, condition checking, and returning in one clean step.

const courses = [
  { name: "JS", price: 999 },
  { name: "Python", price: 1999 },
  { name: "DSA", price: 2999 }
];

// ❌ CLUNKY WAY WITH `.forEach()` (Manual setup + mutation)
const expensive1 = [];
courses.forEach((course) => {
  if (course.price > 1500) {
    expensive1.push(course);
  }
});

// ✅ CLEAN WAY WITH `.filter()` (Declarative, single expression, chainable)
const expensive2 = courses.filter((course) => course.price > 1500);
console.log(expensive2);
// Output: [ { name: 'Python', price: 1999 }, { name: 'DSA', price: 2999 } ]

const mynum = [1,2,3,4,5,6,7,8,9]
const newnums = mynum.filter((num)=>{
    return num >4    // {} scope is open so return else will give empty []
})
console.log(newnums)
// 3. KEY RULES OF `.filter()`
// 1. ALWAYS RETURNS A NEW ARRAY: Even if 0 items match, it returns `[]` (never `undefined`).
// 2. TRUTHY / FALSY RETURN: Whatever you return is converted to boolean (`true` = keep, `false` = drop).
// 3. TRAP — FORGETTING `return` WITH `{}`:
//    const wrong = numbers.filter((num) => { num > 10 }); // ❌ Returns [] because no `return`!
//    const right = numbers.filter((num) => { return num > 10; }); // ✅ Works
// 4. CHAINABLE: Since it returns an array, you can chain `.map()` or `.forEach()` right after it:
//    courses.filter((c) => c.price > 1500).map((c) => c.name); // ['Python', 'DSA']

// chaining in maps
const mynums1 = [1,2,3,4,5,6,7,8,9]
const newnums1 = mynums1.map((nums)=>nums + 10 )
                      .map((nums)=>nums - 1)
                      .map((nums)=> nums / 4)
                      .map((nums)=> nums * 5)
                      .map((nums)=> nums**2)
                      .filter((nums)=> nums >=200)
console.log(newnums1)  // [225, 264.0625, 306.25, 351.5625 ,400, 451.5625, 506.25]

// `.reduce()`

// 1. BASIC STRUCTURE (SYNTAX)
// const result = array.reduce((accumulator, currentValue, index, array) => {
//   return updatedAccumulator; // Whatever you return becomes `accumulator` for the next step!
// }, initialValue);
//
// Parameters:
// - `accumulator`  (acc)  -> Running total / result carried over from the previous step
// - `currentValue` (curr) -> Current element being processed
// - `initialValue`        -> Starting value of `accumulator` (e.g., `0`, `{}`, `[]`).
//                            Always pass this so empty arrays don't throw a TypeError!

// 2. WHEN TO USE `.reduce()`
// ----------------------------------------------------------------------------
// Use `.reduce()` when you want to take an entire array of multiple items and
// boil it down ("reduce" it) into ONE single output value:
// - A single number (sum, total cart price, max/min, average)
// - A single object (frequency counter, grouping by category, indexing by ID)
// - A single flattened array (combining nested arrays into one)
// - Even replacing `.filter().map()` in a single pass for better performance!

const mynums2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const initial = 0;
const newnums2 = mynums2.reduce((a, c) => {
    console.log(`a : ${a} and c : ${c}`);
    return a + c;
}, initial);

console.log(newnums2);


const cart = [
    {
        itemname : "soap",
        price : 400
    },
     {
        itemname : "oil",
        price : 700
    },
     {
        itemname : "sapionin",
        price : 300
    },
     {
        itemname : "ghee",
        price : 1400
    }
];
const finalt =cart.reduce((acc,item)=>acc + item.price,0)
console.log(finalt)

const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];
const countMap = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc; // CRITICAL: Always return `acc` when using `{}` block!
}, {});
console.log(countMap); // { apple: 3, banana: 2, mango: 1 }

// 3. CRITICAL GOTCHAS OF `.reduce()`
// 1. FORGETTING `return acc`: If you use curly braces `{}` and forget `return acc`,
//    `acc` becomes `undefined` on the 2nd iteration and crashes!
// 2. OMITTING `initialValue`:
//    - Without `initialValue`, `acc` defaults to `array[0]` and iteration starts at index 1.
//    - Calling `[].reduce((a, b) => a + b)` with NO initialValue throws a TypeError!
//    - When reducing an array of objects into a number/object, `initialValue` is REQUIRED.

const mydata = ["a", 1, "b", 2, 3, "c", "altaf"];

function mytype(data) {
  const string = [];
  const number = [];

  for (const item of data) {
    if (typeof item === "string") {
      string.push(item);
    } else {
      number.push(item);
    }
  }

  return { string, number };
}

const { string, number } = mytype(mydata);
console.log(string); // ["a", "b", "c", "altaf"]
console.log(number); // [1, 2, 3]

// same above by inbuilt method

const mydata1 = ["a", 1, "b", 2, 3, "c", "altaf"];

const string1 = mydata.filter((item) => typeof item === "string");
const number1 = mydata.filter((item) => typeof item === "number");

console.log(string1); // ["a", "b", "c", "altaf"]
console.log(number1); // [1, 2, 3]

// function currying and closure example

function sum(a) {
  let total = a;

  function inner(b) {
    if (b === undefined) {
      return total;
    }

    total += b;
    return inner;
  }

  return inner;
}

console.log(sum(1)(2)(3)(4)()); // 10
console.log(sum(5)(10)());      // 15

let array = [1, 2, 3, 4, 5];
let result = array.map(n => n > 3);

for (let i = 0; i < array.length; i++) {
    result.push(array[i] > 3);
}
result.length = array.length; // without this the result will be [false,false,false,true,true,  false,false,false,true,true]

console.log(result);
