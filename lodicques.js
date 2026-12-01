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
