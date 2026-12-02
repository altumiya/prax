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
