// 1. WHAT IS A FUNCTION?
// A function is a reusable block of code that performs a task.
// Instead of writing the same code repeatedly, write it once and call the function whenever needed.

// SYNTAX:
// function functionName(parameters) {
//     // statements
//     return result;
// }

// Function definition (creating a function).
function addTwoNumbers(first, second) {
    return first + second;
}

// Function call (running a function).
console.log(addTwoNumbers(5, 4)); // 9

// 2. PARAMETERS AND ARGUMENTS

// Parameters = variables written when defining a function.
// Arguments = actual values passed when calling a function.

function calculateTotal(price, gstRate) { // parameters
    const tax = price * (gstRate / 100);
    return price + tax;
}

const finalAmount = calculateTotal(1000, 18); // arguments

console.log(finalAmount); // 1180

// 3. RETURN VS CONSOLE.LOG()
// console.log() = displays something in the console.
// return = sends a value back from the function.

// console.log() does NOT automatically return a value.

function firstFunction() {
    console.log(10);
}

function secondFunction() {
    return 10;
}

const result1 = firstFunction();  // displays 10
console.log(result1);             // undefined

const result2 = secondFunction();
console.log(result2);             // 10

// IMPORTANT:
// return ends the function immediately.
// Code written after return will not execute.

function example() {
    return 100;
    console.log("Hello"); // Never executes.
}

// 4. FUNCTION REFERENCE

// A function can be stored inside a variable.
// Without parentheses = function reference.
// With parentheses = function execution.

function calculate(a, b) {
    return a + b;
}

const billingHelper = calculate; // Reference, not execution.

console.log(billingHelper(10, 20)); // 30

// Both variables point to the same function.

// 5. FUNCTION DECLARATION VS FUNCTION EXPRESSION

// A. FUNCTION DECLARATION

// Can be called before its definition because of hoisting.

console.log(addNumbers(5, 10)); // 15

function addNumbers(a, b) {
    return a + b;
}


// B. FUNCTION EXPRESSION

// Function stored inside a variable.
// Cannot be accessed before the variable is initialized.

const multiplyNumbers = function (a, b) {
    return a * b;
};

console.log(multiplyNumbers(5, 10)); // 50

// 6. ARROW FUNCTIONS

// Arrow functions provide a shorter way to write functions.

// NORMAL FUNCTION:
function add(a, b) {
    return a + b;
}

// ARROW FUNCTION:
const addArrow = (a, b) => {
    return a + b;
};

// SHORT ARROW FUNCTION:
// If there is only one expression, return is automatic.

const addShort = (a, b) => a + b;

// One parameter: parentheses are optional.
const square = number => number * number;

// No parameters: parentheses are required.
const sayHello = () => "Hello";

// Returning an object:
// Wrap the object in parentheses so JavaScript
// understands that it is an object, not a function body.

const createUser = () => ({ username: "altaf" });

console.log(addArrow(2, 4));       // 6
console.log(addShort(2, 4));      // 6
console.log(square(5));           // 25
console.log(sayHello());          // Hello
console.log(createUser());

// 7. DEFAULT PARAMETERS

// Default parameters provide a value when an argument is missing or undefined.

function welcomeUser(username = "Guest") {
    return `Welcome ${username}`;
}

console.log(welcomeUser("Altaf")); // Welcome Altaf
console.log(welcomeUser());        // Welcome Guest

// A default value is used when the argument is undefined, not when it is null or another falsy value.

// 8. REST PARAMETERS (...)

// Rest collects multiple remaining arguments into an array. It must be the LAST parameter.

function collectPrices(first, second, ...remaining) {
    console.log(first);
    console.log(second);
    console.log(remaining);
}

collectPrices(200, 300, 500, 700);

// first = 200
// second = 300
// remaining = [500, 700]

// 9. SPREAD OPERATOR (...)

// Spread does the opposite of rest in many situations.
// It expands an array or iterable into individual values.

const numbers = [10, 20, 30];

function addThreeNumbers(a, b, c) {
    return a + b + c;
}

console.log(addThreeNumbers(...numbers)); // 60

// REST = collects values.
// SPREAD = expands values.

// 10. PASSING OBJECTS TO FUNCTIONS

// We can pass an object as an argument.
// Access its properties using dot notation.

function handleObject(anyObject) {
    console.log(
        `Username is ${anyObject.username} and price is ${anyObject.price}`
    );
}

handleObject({
    username: "altaf",
    price: 500
});

// 11. PASSING ARRAYS TO FUNCTIONS

// Arrays can also be passed as arguments.

const myArray = [10, 20, 30, 40, 50];

function getValue(array) {
    return array[2];
}

console.log(getValue(myArray)); // 30

// 12. IIFE (IMMEDIATELY INVOKED FUNCTION EXPRESSION)

// IIFE = a function that executes immediately after creation.

// Why use it?
// - Run setup code immediately.
// - Keep variables inside its own function scope.
// - Avoid creating unnecessary global variables.

// SYNTAX:

(function (name) {
    console.log(`Hello, ${name}`);
})("Altaf");

// Named IIFE:

(function connectDatabase() {
    const privateValue = "hidden";
    console.log("Database connected");
})();

// IIFE creates its own function scope.
// It does not make variables globally accessible.

// 13. THIS KEYWORD

// `this` refers to the object that calls a regular method.
// Its value depends on HOW the function is called.

const user = {
    username: "altaf",

    welcomeMessage() {
        console.log(`${this.username}, welcome to the world`);
    }
};

user.welcomeMessage(); // altaf, welcome to the world

// Here, user calls welcomeMessage().
// Therefore, this = user.

// IMPORTANT:
// `this` is not automatically the object where a function is written. 
// The calling situation determines its value for regular functions.

// 14. REGULAR FUNCTION VS ARROW FUNCTION (THIS)

const person = {
    name: "Aarav",

    // Regular method:
    // this refers to person because person calls the method.
    regularSayHi() {
        console.log(this.name);
    },

    // Arrow function:
    // Arrow functions do NOT create their own this.
    // They take this from the surrounding scope.
    // The object does not provide their this.
    arrowSayHi: () => {
        console.log(this.name);
    },

    // Useful arrow function example:
    delayedHi() {
        // Regular method's this refers to person.
        // Arrow function inside setTimeout inherits that this.
        setTimeout(() => {
            console.log(this.name);
        }, 500);
    }
};

person.regularSayHi(); // Aarav

person.arrowSayHi();
// Usually undefined in a browser's global context.
// Exact result depends on the surrounding environment.

person.delayedHi(); // Aarav after 500ms

// 15. LEXICAL SCOPE

// Lexical scope means an inner function can access variables from the function or block in which it was created.

// Inner function can access outer variables.
// Outer function cannot access inner variables.

function outerFunction() {

    const username = "altaf";

    function innerFunction() {
        console.log(username); // Can access outer variable.
    }

    innerFunction();

    // console.log(password); // Cannot access inner variable.
}

outerFunction();

// 16. CLOSURES

// Closure = a function remembers variables from its outer scope even after the outer function has finished executing.

// Why useful?
// - Maintain private data.
// - Create counters.
// - Remember previous values.
// - Create function factories.

function makeNameLogger() {

    const username = "altaf";

    return function () {
        console.log(username);
    };
}

const logRememberedName = makeNameLogger();

logRememberedName(); // altaf

// makeNameLogger() has finished executing, but the returned function still remembers username.


// CLOSURE PRACTICAL EXAMPLE: COUNTER

function createCounter() {

    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// count is private.
// It can only be changed through the returned function.

// 17. CALLBACK FUNCTIONS

// Callback = a function passed as an argument to another function.
// The receiving function can execute that callback later.

function greetUser(username, callback) {

    console.log(`Hello ${username}`);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greetUser("Altaf", sayBye);

// Output:
// Hello Altaf
// Goodbye!

// IMPORTANT:
// sayBye   = passes the function.
// sayBye() = executes the function immediately.


// CALLBACK WITH setTimeout:

setTimeout(function () {
    console.log("Executed after 1 second");
}, 1000);

// setTimeout is a built-in function.It schedules the callback to run later.

// 18. HIGHER-ORDER FUNCTIONS

// A higher-order function is a function that:
// 1. Accepts another function as an argument, OR
// 2. Returns another function.

// Example 1: Accepts a function.

function calculate(a, b, operation) {
    return operation(a, b);
}

function addition(a, b) {
    return a + b;
}

console.log(calculate(10, 20, addition)); // 30

// Example 2: Returns another function.

function multiplyBy(number) {
    return function (value) {
        return value * number;
    };
}

const double = multiplyBy(2);

console.log(double(5)); // 10

// 19. FIRST-CLASS FUNCTIONS

// JavaScript treats functions like normal values.

// This means functions can be:
// 1. Stored in variables.
// 2. Passed as arguments.
// 3. Returned from other functions.
// 4. Stored inside objects and arrays.

// Example:

const myFunction = function () {
    return "Hello";
};

const functionArray = [myFunction];

console.log(functionArray[0]()); // Hello

// Functions are first-class citizens in JavaScript.

// 20. PURE FUNCTIONS AND IMPURE FUNCTIONS

// PURE FUNCTION:
// - Same input always produces the same output.
// - Does not modify outside variables.
// - Does not create external side effects.

function pureAdd(a, b) {
    return a + b;
}

console.log(pureAdd(5, 5)); // 10


// IMPURE FUNCTION:
// Changes something outside its own scope.

let total = 0;

function impureAdd(number) {
    total += number;
}

impureAdd(10);

console.log(total); // 10

// Pure functions are easier to test, understand and debug.

// 21. RECURSION

// Recursion = a function calling itself.

// Every recursive function needs:
// 1. Base condition = stops the function.
// 2. Recursive call = calls itself with a smaller problem.

// Example: Factorial

function factorial(number) {

    // Base condition:
    if (number <= 1) {
        return 1;
    }

    // Recursive call:
    return number * factorial(number - 1);
}

console.log(factorial(5)); // 120

// 5 * 4 * 3 * 2 * 1 = 120

// Without a proper base condition,recursion can continue until a stack overflow occurs.

// 22. FUNCTION AS AN OBJECT

// In JavaScript, functions are objects with callable behaviour.
// They can have properties and methods.

function sayHello() {
    console.log("Hello");
}

sayHello.language = "JavaScript";

console.log(sayHello.language); // JavaScript

// Functions can also use built-in methods such as:
// call(), apply() and bind().
// These are useful when working with `this`.

// 23. ARGUMENTS OBJECT

// Regular functions have an arguments object.It contains the arguments passed to that function.
// Arrow functions do NOT have their own arguments object.

function showArguments() {
    console.log(arguments);
}

showArguments(10, 20, 30);

// Modern alternative: use rest parameters.

function showValues(...values) {
    console.log(values);
}
showValues(10, 20, 30); // [10, 20, 30]

// 24. FUNCTION SCOPE AND BLOCK SCOPE

// Function scope:
// Variables declared with var, let and const inside a function cannot be accessed outside that function.

function testScope() {

    const username = "altaf";

    if (true) {
        const age = 30;
        console.log(username); // Accessible.
        console.log(age);      // Accessible.
    }

    // console.log(age); // Error: block-scoped variable.
}
testScope();

// BLOCK SCOPE:
// let and const are limited to the nearest enclosing block.

// FUNCTION SCOPE:
// var is limited to the nearest function.

// Braces in if, for and while create blocks.
// Braces used to define a normal function create function scope.

// 25. HOISTING

// Hoisting means JavaScript processes declarations before executing the code.

// FUNCTION DECLARATION:
// Can be called before its definition.

console.log(hoistedAdd(2, 3)); // 5

function hoistedAdd(a, b) {
    return a + b;
}

// FUNCTION EXPRESSION:
// Cannot be called before the variable is initialized.

const hoistedMultiply = function (a, b) {
    return a * b;
};

// Calling it before initialization causes an error.

// IMPORTANT:
// let and const are hoisted but remain in the Temporal Dead Zone (TDZ) until initialized.

// 26. IMPORTANT BUILT-IN FUNCTION METHODS

// call():
// Calls a function immediately.
// Passes this as the first argument.

function introduce(city) {
    console.log(`${this.name} lives in ${city}`);
}

const personOne = {
    name: "Altaf"
};

introduce.call(personOne, "Mumbai");
// Altaf lives in Mumbai


// apply():
// Similar to call(), but arguments are passed as an array.

introduce.apply(personOne, ["Mumbai"]);


// bind():
// Returns a NEW function with this permanently bound to the provided object.

const boundIntroduce = introduce.bind(personOne, "Mumbai");

boundIntroduce();

// 27. COMMON JAVASCRIPT FUNCTION MISTAKES

// 1. Forgetting to call a function.
function hello() {
    return "Hello";
}
console.log(hello);   // Function reference.
console.log(hello()); // Executes function.

// 2. Forgetting return.
function wrongAdd(a, b) {
    a + b; // Result is not returned.
}
console.log(wrongAdd(2, 3)); // undefined

// 3. Confusing callback reference with execution.
function runCallback(callback) {
    callback();
}
function sayWelcome() {
    console.log("Welcome");
}
runCallback(sayWelcome);   // Correct.
 // runCallback(sayWelcome()); // Wrong for this example.

// 4. Arrow functions and this.

// Arrow functions do not have their own this.
// Use regular methods when you need this to refer to the object calling the method.

// 5. Missing base condition in recursion.

// Always provide a condition that stops recursion.

// FINAL REVISION: REMEMBER THESE

// FUNCTION          = Reusable block of code.
// PARAMETER         = Named input in function definition.
// ARGUMENT          = Actual value passed during function call.
// RETURN            = Sends a value back and ends the function.
// FUNCTION CALL     = Executes a function using ().
// REFERENCE         = Points to a function without executing it.
// DECLARATION       = function name() {}
// EXPRESSION        = const fn = function() {}
// ARROW FUNCTION    = const fn = () => {}
// DEFAULT PARAMETER = Provides a fallback for undefined.
// REST              = Collects remaining arguments into an array.
// SPREAD            = Expands iterable values.
// IIFE              = Executes immediately after creation.
// THIS              = Depends on how a regular function is called.
// LEXICAL SCOPE     = Inner code can access outer variables.
// CLOSURE           = Function remembers its outer variables.
// CALLBACK          = Function passed to another function.
// HIGHER-ORDER      = Accepts or returns another function.
// FIRST-CLASS       = Functions can be treated like values.
// PURE FUNCTION     = Same input, same output, no side effects.
// RECURSION         = Function calls itself.
// HOISTING          = Declarations are processed before execution.
// CALL              = Invokes function with a specified this.
// APPLY             = Like call, but arguments are an array.
// BIND              = Returns a new function with fixed this.
