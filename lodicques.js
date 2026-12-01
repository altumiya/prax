const numbers = [10, 20, 10, 30, 20, 10, 40];
let count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === numbers[0]) {
        count++;
    }
}

console.log(`the number 10 appears ${count} times in a row`);
