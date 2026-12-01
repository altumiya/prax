// Function: A reusable set of statements that performs a specific task or calculates a value.
// Block: The code enclosed inside curly braces { ... }. It groups statements together and defines the body (scope) of the function.
// Parameter: A placeholder variable listed inside the parentheses ( ... ) when you define a function.
// Argument: The actual value you pass into the function when you call (invoke) it.

// 1. FUNCTION: Declared using the 'function' keyword, followed by its name 'calculateTotal'
// 2. PARAMETERS: 'price' and 'gstRate' are placeholders waiting for real data
function calculateTotal(price, gstRate) {
  
  // 3. BLOCK: Everything inside these curly braces { } belongs to the function's body
  const tax = price * (gstRate / 100);
  const total = price + tax;
  
  return total; // Sends the final result back
}
// 4. EXECUTION (With parentheses): Runs the function immediately with arguments 1000 and 18
const finalAmount = calculateTotal(1000, 18);
console.log(finalAmount); // Output: 1180 (Stores the returned number)

// 5. REFERENCE (Without parentheses): Points to the function itself without running it
const billingHelper = calculateTotal; 
console.log(billingHelper); // Output: [Function: calculateTotal] (Stores the function itself)

// Now you can execute it later using the new reference name:
console.log(billingHelper(2000, 18)); // Output: 2360

function add2num(num1,num2){
  return num1 + num2
}
const result = add2num(5,4) // if arguement is not given it will console NaN
console.log(result)

(function (name){
  console.log(`Hello , ${name}`);
})("Altaf");

function calculateprice(val1, val2, ...num1){
    return num1
}
console.log(calculateprice(200,300,500,700)) // [500,700] as 200 and 300 are assigned to val1 and val2 respectively

// another way in object
function handleobj(anyobj){
console.log(`username is ${anyobj.username} and price is ${anyobj.price}`)
}
handleobj({
    username: "altaf",
    price : 500
})

const user={
    username:"altaf",
    price:999,
    welcomemsg : function(){
        console.log(`${this.username}, welcome to world`) //altaf, welcome to world // 'this' refers to the current context (the object currently executing the function).
    }
}
user.welcomemsg()
console.log(this) // {}

const one= ()=>{
    console.log(this) //{}
}
one()

const person = {
  name: "Aarav",

  // 1. REGULAR FUNCTION
  regularSayHi: function () {
    // Has its own 'this' because regular functions look at WHO called them ('person')
    console.log(this.name); // Output: "Aarav"
  },

  // 2. ARROW FUNCTION
  arrowSayHi: () => {
    // WHY NO 'this'? Arrow functions were designed to borrow 'this' from their parent function.
    // Since 'person' is an object (NOT a function), there is no parent function here—so it goes to the empty global scope.
    console.log(this.name); // Output: undefined
  },

  // 3. WHERE ARROW FUNCTION ACTUALLY SHINES (Inside a parent function)
  delayedHi: function () {
    // Here, 'delayedHi' IS a parent function whose 'this' is 'person'
    setTimeout(() => {
      // Arrow function borrows 'this' from 'delayedHi'—which is why it was created!
      console.log(this.name); // Output: "Aarav"
    }, 500);
  }
};

person.regularSayHi(); // "Aarav"
person.arrowSayHi();   // undefined (no parent function to borrow from)
person.delayedHi();    // "Aarav" (borrows 'this' from delayedHi)

const myarray = [10, 20, 30, 40, 50];

// 2. FUNCTION & PARAMETER: 'getarray' is a placeholder waiting to receive an array
function getvalue(getarray) {
  
  // 3. BLOCK: Accesses the element at index 2 of whatever array is passed in, and sends it back
  return getarray[2]; 
}

// 4. EXECUTION & ARGUMENT: Passes 'myarray' (by reference) into 'getvalue'
// Inside the function, 'getarray' now points to 'myarray', so getarray[2] evaluates to 30
console.log(getvalue(myarray)); // Output: 30
console.log(getvalue([10, 20, 30, 40, 50])); // Output: 30 this way can also be used

// 1. FUNCTION DECLARATION (Hoisted)
// Calling this BEFORE it is written works because JS loads the entire function into memory first
console.log(addNumbers(5, 10)); // Output: 15

function addNumbers(a, b) {
  return a + b;
}

// 2. FUNCTION EXPRESSION (Not hoisted the same way)
// Calling a function stored in 'const' or 'let' before its line throws a ReferenceError
// console.log(multiplyNumbers(5, 10)); // ❌ Error: Cannot access 'multiplyNumbers' before initialization

const multiplyNumbers = function(a, b) {
  return a * b;
};

// Works only AFTER the variable is initialized
console.log(multiplyNumbers(5, 10)); // Output: 50

const add= (num1, num2)=>{
    return num1 + num2
    
}
console.log(add(2,4)) //6

const add1= (num1, num2)=> num1 + num2
    
console.log(add1(3,4)) //7

const add3= (num1, num2)=> ({username:"altaf"})
    
console.log(add3(3,4))   //{ username: 'altaf' } The parentheses around { username: "altaf" } tell JavaScript to treat it as an object literal and return it from the arrow function:

function  multipleby5(num){
    return num*5
}
multipleby5.power =2
console.log(multipleby5(5)) //25
console.log(multipleby5.power) //2
console.log(multipleby5.prototype) //{}


// lexical scope eg
function outer(){
    let username ="altaf";
    function inner(){
        console.log("inner", username) //inner altaf
    }
    inner()
    console.log("outer", username) //outer altaf
}
outer()

//closure eg 
function outer(){
    let username ="altaf"
    let secret = "mysec"
    function inner(){
        
        console.log("inner", username) // inner altaf
    }
    function inner2(){
        console.log("inner2", username) // inner2 altaf
        console.log(secret) // mysec
    }
    inner()
    inner2()
    console.log("outer", username) // outer altaf
}
outer()
  
// IIFE (Immediately Invoked Function Expression)
// WHAT IS IT?
// A function that executes automatically the moment it is created—no need to call it later.
// WHY USE IT?
// 1. Keeps variables private so they don't pollute/overwrite global variables.
// 2. Runs setup/config code immediately once when the file loads.

// 1. NAMED IIFE (Standard Function)
// First () wraps the function as an expression | Second () executes it immediately
(function connectDB() {
  const dbSecret = "xyz123"; // Private to this block—cannot be accessed outside! this is named IFFE
  console.log("Database connected immediately!");
})(); // <--- ALWAYS put a semicolon ';' after an IIFE so JS knows where it ends!

// 2. UNNAMED / ARROW IIFE (With Parameters & Arguments)
// Parameters go in the function definition; arguments go inside the execution ()
((userName) => {
  console.log(`Welcome, ${userName}!`); // Output: Welcome, Rohan!
})("Rohan");

// 3. PROOF OF PRIVACY (No Global Pollution)
// console.log(dbSecret); // ❌ ReferenceError: dbSecret is not defined (stays safely hidden!)

// ARROW IIFE & WHY THE SEMICOLON (;) IS NEEDED
// 1. ARROW IIFE SYNTAX
// First () wraps the arrow function | Second () executes it right away
(() => {
  const status = "Server Ready"; // Private variable
  console.log(status);           // Output: Server Ready
})(); // <--- CRITICAL SEMICOLON!

// 2. WHY IS THE SEMICOLON (;) NEEDED?
// JavaScript engines don't know where an IIFE ends unless you put ';'.
// Without ';', JS tries to merge two back-to-back IIFEs into one broken call!

// ❌ WITHOUT ';' (Throws TypeError: (...) is not a function):
// (() => { console.log("First") })()
// (() => { console.log("Second") })()
// JS reads this as: (() => {})()(() => {})() — trying to call the result of the 1st as a function!

// ✅ WITH ';' (Works cleanly):
(() => {
  console.log("First Arrow IIFE");
})();

((name) => {
  console.log(`Second Arrow IIFE for ${name}`); // Second Arrow IIFE for Altaf
})("Altaf");
