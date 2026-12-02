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

const mynum = [1,2,3,4,5,6,7,8,9]
const newnums = mynum.filter((num)=>{
    return num >4
})
console.log(newnums)

const mynums1 = [1,2,3,4,5,6,7,8,9]
const newnums1 = mynums1.map((nums)=>nums + 10 )
                      .map((nums)=>nums - 1)
                      .map((nums)=> nums / 4)
                      .map((nums)=> nums * 5)
                      .map((nums)=> nums**2)
                      .filter((nums)=> nums >=200)
console.log(newnums1)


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
