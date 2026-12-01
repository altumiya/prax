// Function: reusable statements for a task or calculation.
// A block is a group of statements enclosed in { ... }.
// A parameter is a named input; an argument is the value passed at a call.

function calculateTotal(price, gstRate) {
  const tax = price * (gstRate / 100);
  return price + tax;
}
const finalAmount = calculateTotal(1000, 18);
console.log(finalAmount); // 1180

// A reference points to the function without invoking it.
const billingHelper = calculateTotal;
console.log(billingHelper(2000, 18)); // 2360

function addTwoNumbers(first, second) {
  return first + second;
}
console.log(addTwoNumbers(5, 4));

// IIFE (Immediately Invoked Function Expression).
(function (name) {
  console.log(`Hello, ${name}`);
})("Altaf");

function collectPrices(first, second, ...remaining) {
  return remaining;
}
console.log(collectPrices(200, 300, 500, 700)); // [500, 700]

function handleObject(anyObject) {
  console.log(`username is ${anyObject.username} and price is ${anyObject.price}`);
}
handleObject({ username: "altaf", price: 500 });

const user = {
  username: "altaf",
  price: 999,
  welcomeMessage() {
    console.log(`${this.username}, welcome to the world`);
  }
};
user.welcomeMessage();

const person = {
  name: "Aarav",
  regularSayHi() {
    console.log(this.name); // method call: this is person
  },
  arrowSayHi: () => {
    // Arrow functions capture this lexically; an object does not set their this.
    console.log(this.name);
  },
  delayedHi() {
    setTimeout(() => {
      console.log(this.name); // arrow captures this from delayedHi
    }, 500);
  }
};
person.regularSayHi();
person.arrowSayHi();
person.delayedHi();

const myArray = [10, 20, 30, 40, 50];
function getValue(array) {
  return array[2];
}
console.log(getValue(myArray)); // 30

// Function declarations are hoisted within their scope.
console.log(addNumbers(5, 10)); // 15
function addNumbers(first, second) {
  return first + second;
}

// Function expressions and arrow functions follow their variable's
// initialization rules; they cannot be called before initialization.
const multiplyNumbers = function (first, second) {
  return first * second;
};
console.log(multiplyNumbers(5, 10)); // 50

// Concise arrow body: implicit expression return.
const addArrow = (first, second) => first + second;
// Block body: use an explicit return to return a value.
const multiplyArrow = (first, second) => {
  const product = first * second;
  return product;
};
// Parentheses make an object literal an expression body.
const createUserObject = () => ({ username: "altaf" });
console.log(addArrow(2, 4), multiplyArrow(3, 4), createUserObject());

// Lexical scope: an inner function can access names in its enclosing scope.
function lexicalScopeExample() {
  const username = "altaf";
  function inner() {
    console.log("inner", username);
  }
  inner();
}
lexicalScopeExample();

// Closure: returned function continues to access its enclosing variables.
function makeNameLogger() {
  const username = "altaf";
  return function () {
    console.log(username);
  };
}
const logRememberedName = makeNameLogger();
logRememberedName();

// IIFE keeps setup values inside its function scope and runs immediately.
(function connectDatabase() {
  const privateSetupValue = "hidden";
  console.log("Database setup complete", privateSetupValue);
})();

// Scope and return reminder:
// Braces after if/for/while/function create statement blocks. let/const
// declarations are block-scoped. A single-statement if without braces does
// not create a new lexical scope. Arrow functions with expression bodies
// return implicitly; block-bodied arrows need `return` when returning a value.
