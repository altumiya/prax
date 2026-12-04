// 1. SYNCHRONOUS JAVASCRIPT
// Synchronous means JavaScript executes instructions one by one.
// It completes the current instruction before moving to the next.

// Example:
console.log("First");
console.log("Second");
console.log("Third");

// Output:
// First
// Second
// Third

// 2. SINGLE-THREADED JAVASCRIPT
// Thread = A worker that executes instructions.
// Single-threaded means JavaScript has one main thread
// responsible for executing JavaScript code.
// It executes one piece of JavaScript at a time.
// IMPORTANT:
// Single-threaded does not mean the entire browser or Node.js
// runtime can perform only one operation at a time.

// 3. JAVASCRIPT ENGINE
// JavaScript Engine = Software that executes JavaScript.
// Examples:
// Chrome = V8
// Node.js = V8
// Firefox = SpiderMonkey

// The engine executes JavaScript and manages memory.

// Important components:
// 1. Call Stack
// 2. Heap Memory

// 4. EXECUTION CONTEXT
// Execution Context = Environment where JavaScript code runs.
//
// TWO IMPORTANT TYPES:

// A. GLOBAL EXECUTION CONTEXT (GEC)
// Created when JavaScript starts executing.

// B. FUNCTION EXECUTION CONTEXT (FEC)
// Created whenever a function is called.
// Example:

function greet() {
    let message = "Hello";
    console.log(message);
}

greet();

// When greet() is called:
// 1. Function execution context is created.
// 2. Function executes.
// 3. Function finishes.
// 4. Its execution context is removed from the call stack.

// 5. CALL STACK
// Call Stack manages function execution.

// It follows LIFO:
// Last In, First Out.

// Example:

function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello");
}

first();

// Execution:

// Global Execution Context
// first()
// second()
// third()

// third() finishes first.
// Then second() finishes.
// Then first() finishes.
// Each function is removed after completion.

// 6. HEAP MEMORY
// Heap Memory stores dynamically allocated data.
// Objects and arrays are typically stored in heap memory.

// Example:

let user = {
    name: "Altaf",
    age: 30
};

// Object is stored in heap memory.
// user holds a reference to that object.
//
// REMEMBER:
// Call Stack = Manages execution.
// Heap = Stores objects and dynamic data.


// PART 2: BLOCKING AND NON-BLOCKING

// 7. BLOCKING CODE
// Blocking means an operation prevents the main JavaScript
// thread from continuing with other JavaScript code.

// Example:

console.log("Start");

for (let i = 0; i < 1000000000; i++) {
    // Heavy calculation
}

console.log("End");

// Output:
// Start
// End

// JavaScript must finish the loop before printing End.

// 8. NON-BLOCKING CODE
// Non-blocking means JavaScript can continue executing
// other code while an asynchronous operation is handled.

// Example:

console.log("Start");

setTimeout(() => {
    console.log("Timer completed");
}, 2000);

console.log("End");

// Output:
// Start
// End
// Timer completed

// PART 3: CALLBACKS

// 9. WHAT IS A CALLBACK?
// Callback = A function passed as an argument to another function.
// The receiving function can execute it later or whena particular event occurs.

// Example:

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye");
}

greet("Altaf", sayBye);

// Output:
// Hello Altaf
// Goodbye

// 10. ASYNCHRONOUS CALLBACK
// A callback can execute after an asynchronous operation completes.

// Example:

console.log("Start");

setTimeout(() => {
    console.log("Callback executed");
}, 2000);

console.log("End");

// Output:
// Start
// End
// Callback executed

// 11. REGISTERING A CALLBACK
// Registering a callback means arranging for a function to execute when an operation or event is ready.

// Example:

setTimeout(() => {
// This function is registered as a timer callback.
    console.log("Timer finished");
}, 2000);

// 12. CALLBACK HELL
// Callback Hell happens when callbacks are nested deeply.
// It makes code difficult to read, understand and maintain.

// Example:

function getUser(callback) {
    setTimeout(() => {
        console.log("User received");

        callback();

    }, 1000);
}

function getOrders(callback) {
    setTimeout(() => {
        console.log("Orders received");

        callback();

    }, 1000);
}

function getPayment(callback) {
    setTimeout(() => {
        console.log("Payment received");

        callback();

    }, 1000);
}

getUser(() => {
    getOrders(() => {
        getPayment(() => {
            console.log("Everything completed");
        });
    });
});

// This is an example of nested callbacks.
// Promises help organize this kind of asynchronous workflow.

// PART 4: ASYNCHRONOUS JAVASCRIPT RUNTIME

// 13. WEB APIs
// Web APIs are features provided by the browser runtime.
// Examples:
// 1. setTimeout()
// 2. setInterval()
// 3. DOM events
// 4. fetch()

// The browser handles certain operations outside the JavaScript engine's main execution thread.

// Node.js has its own runtime APIs and uses libuv for its event loop and various asynchronous operations.

// 14. TASK QUEUE / MACROTASK QUEUE
// Holds callbacks from certain asynchronous operations.

// Examples:
// setTimeout()
// setInterval()
// Certain browser events.

// Example:

setTimeout(() => {
    console.log("Task Queue callback");
}, 0);

// 15. MICROTASK QUEUE
// Holds microtasks.

// Examples:
// Promise.then()
// Promise.catch()
// Promise.finally()
// queueMicrotask()

// Microtasks are processed before the next task
// from the regular task queue.

// Example:

Promise.resolve().then(() => {
    console.log("Microtask");
});

// 16. EVENT LOOP
// Event Loop coordinates execution of queued callbacks.
// Simplified process:

// 1. Synchronous JavaScript executes.
// 2. Asynchronous operations are registered.
// 3. Callbacks become eligible when operations complete.
// 4. When the current JavaScript execution is complete, microtasks are processed.
// 5. The runtime can then process the next eligible task.

// IMPORTANT:
// Callbacks eventually execute on the call stack.
// Event Loop coordinates their scheduling.

// 17. EXECUTION ORDER EXAMPLE

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");

// OUTPUT:
// A
// D
// C
// B
//
// WHY?
// A = Synchronous.
// setTimeout = Registers timer callback.
// Promise.then = Registers microtask.
// D = Synchronous.
// C = Microtask executes.
// B = Task callback executes.

// PART 5: PROMISES


// 18. WHAT IS A PROMISE?
// Promise = An object representing the eventual result of an asynchronous operation.
// A Promise can have THREE states:
// 1. PENDING   = Operation is still running.
// 2. FULFILLED = Operation completed successfully.
// 3. REJECTED  = Operation failed.
// Example:

const myPromise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject("Operation failed");
    }

});


// 19. RESOLVE AND REJECT
// resolve() = Fulfills the Promise.
// reject() = Rejects the Promise.
// IMPORTANT:
// Calling resolve or reject settles the Promise.
// It does not immediately execute the .then() or .catch()
// callback. Those callbacks are scheduled as microtasks.

// 20. THEN()
// then() handles a fulfilled Promise.
// Example:

const promise1 = new Promise((resolve) => {
    resolve("Data received");
});

promise1.then((result) => {
    console.log(result);
});

// Output:
// Data received


// 21. CATCH()
// catch() handles a rejected Promise.
// Example:

const promise2 = new Promise((resolve, reject) => {
    reject("Something went wrong");
});

promise2.catch((error) => {
    console.log(error);
});

// Output:
// Something went wrong


// 22. FINALLY()
// finally() executes when a Promise settles, whether fulfilled or rejected.
// Example:

Promise.resolve("Success")
    .then((result) => {
        console.log(result);
    })
    .finally(() => {
        console.log("Process completed");
    });

// Output:
// Success
// Process completed


// 23. PROMISE CHAINING
// Promise chaining means connecting multiple .then() methods.
// Each .then() returns a new Promise.
// The returned value becomes the next .then() input.
// Example:

Promise.resolve(10)

    .then((number) => {
        console.log(number);

        return number * 2;
    })

    .then((number) => {
        console.log(number);

        return number * 3;
    })

    .then((number) => {
        console.log(number);
    });

// Output:
// 10
// 20
// 60


// 24. PROMISE METHODS

// Promise.all()
// Waits for all Promises to fulfill.
// Rejects if any input Promise rejects.

// Promise.allSettled()
// Waits for all Promises to settle.
// Returns the status and result of each.

// Promise.race()
// Settles with the first Promise to settle.

// Promise.any()
// Fulfills with the first fulfilled Promise.
// Rejects with AggregateError if all reject.

// Example: Promise.all()

const p1 = Promise.resolve("User");
const p2 = Promise.resolve("Orders");
const p3 = Promise.resolve("Payment");

Promise.all([p1, p2, p3])
    .then((results) => {
        console.log(results);
    });

// Output:
// ["User", "Orders", "Payment"]

// PART 6: ASYNC / AWAIT

// 25. WHAT IS ASYNC?
// async is a keyword used before a function.
// An async function always returns a Promise.
// Example:

async function greetUser() {
    return "Hello Altaf";
}

greetUser().then((result) => {
    console.log(result);
});

// Output:
// Hello Altaf
// Even though we return a normal string,
// the async function returns a fulfilled Promise.

// 26. WHAT IS AWAIT?
// await is used inside an async function to wait for a Promise to settle.
// If fulfilled, await gives us its fulfilled value.
// If rejected, await throws the rejection reason.
// IMPORTANT:
// await pauses the execution of its surrounding async function.
// It does NOT block the JavaScript main thread.

// Example:

function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

async function showData() {

    console.log("Start");

    const result = await getData();

    console.log(result);

    console.log("End");
}

showData();

// Output:
// Start
// (After approximately 2 seconds)
// Data received
// End
//
// While showData() is suspended at await,
// other JavaScript code can execute.

// 27. ASYNC/AWAIT VS PROMISE THEN

// USING THEN:

getData().then((result) => {
    console.log(result);
});

// USING ASYNC/AWAIT:

async function displayData() {
    const result = await getData();

    console.log(result);
}

displayData();

// Both approaches can handle the same Promise.
// async/await often makes sequential code easier to read.

// 28. SEQUENTIAL ASYNC OPERATIONS
// Here the second operation waits for the first operation.

async function processData() {

    const user = await getData();

    const orders = await getData();

    console.log(user);
    console.log(orders);
}

processData();

// Each await waits for its Promise before continuing
// inside this async function.

// 29. PARALLEL ASYNC OPERATIONS
// Promise.all() allows independent operations
// to run concurrently.

// Example:

async function loadEverything() {

    const [user, orders] = await Promise.all([
        getData(),
        getData()
    ]);

    console.log(user);
    console.log(orders);
}

loadEverything();

// Both operations start without waiting for each other.
// Promise.all waits for both to fulfill.

// PART 7: ERROR HANDLING
// 30. TRY / CATCH
// try = Code that might throw an error.
// catch = Handles the error.

// Example:

try {

    let result = 10 / 0;

    console.log(result);

} catch (error) {

    console.log("Something went wrong");

}

// 31. TRY / CATCH WITH ASYNC/AWAIT
// Use try/catch to handle rejected Promises when using await.

async function getUsers() {

    try {

        const result = await getData();

        console.log(result);

    } catch (error) {

        console.log("Error:", error);

    }
}

getUsers();

// 32. FINALLY WITH TRY/CATCH
// finally executes whether the try block succeeds
// or an error is caught.
// Example:

async function loadUsers() {

    try {

        console.log("Loading data");

        const result = await getData();

        console.log(result);

    } catch (error) {

        console.log(error);

    } finally {

        console.log("Request process finished");

    }
}

loadUsers();

// PART 8: FETCH API AND SERVER COMMUNICATION

// 33. WHAT IS FETCH?
// fetch() is a browser API used to make HTTP requests.
// It returns a Promise.
// example:

fetch("https://jsonplaceholder.typicode.com/users")

    .then((response) => {
        return response.json();
    })

    .then((data) => {
        console.log(data);
    })

    .catch((error) => {
        console.log(error);
    });


// 34. FETCH USING ASYNC/AWAIT

async function fetchUsers() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log(error);

    }
}

fetchUsers();

// Execution:

// 1. fetch() sends an HTTP request.
// 2. fetch() returns a Promise.
// 3. await pauses the async function.
// 4. Server sends a response.
// 5. Promise fulfills with a Response object.
// 6. response.json() returns another Promise.
// 7. await waits for JSON parsing.
// 8. Data becomes available.
// 9. We can use the data.
// IMPORTANT:
// fetch() does not automatically reject for HTTP errors
// such as 404 or 500.
// Check response.ok to handle those errors.


// 35. FETCH WITH HTTP ERROR HANDLING

async function getUsersFromAPI() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const users = await response.json();

        console.log(users);

    } catch (error) {

        console.log("Request failed:", error.message);

    }
}

getUsersFromAPI();

// PART 9: AXIOS
// 36. WHAT IS AXIOS?
// Axios is an external HTTP client library.
// It is commonly used in React and Node.js applications.
// It returns Promises.
// Example:

// axios.get("/api/users")
//     .then((response) => {
//         console.log(response.data);
//     })
//     .catch((error) => {
//         console.log(error);
//     });


// 37. AXIOS WITH ASYNC/AWAIT
// async function getUsersWithAxios() {
//
//     try {
//
//         const response = await axios.get("/api/users");
//
//         console.log(response.data);
//
//     } catch (error) {
//
//         console.log(error);
//
//     }
//
// }
// Axios automatically rejects for unsuccessful HTTP status codes by default (unless its validation settings are changed).


// PART 10: IMPORTANT INTERVIEW DIFFERENCES

// 38. SYNCHRONOUS VS ASYNCHRONOUS
// Synchronous:
// Executes instructions sequentially.
// Current operation must finish before moving forward.

// Asynchronous:
// Allows certain operations to complete later.
// JavaScript can execute other code in the meantime.

// 39. BLOCKING VS NON-BLOCKING
// Blocking:
// Prevents the main JavaScript thread from progressing.

// Non-blocking:
// Allows the main thread to continue while
// an asynchronous operation is handled.

// 40. CALLBACK VS PROMISE
// Callback:
// A function passed to another function.
// Promise:
// An object representing the eventual result of an operation.
// Promises provide a structured way to handle
// asynchronous success and failure.


// 41. PROMISE VS ASYNC/AWAIT
// Promise:
// Uses then(), catch() and finally().
// Async/await:
// Uses async and await keywords.
// Both work with Promises.
// Async/await makes asynchronous code easier to read.


// 42. TASK QUEUE VS MICROTASK QUEUE
// Task Queue:
// Holds callbacks from certain tasks such as setTimeout.
// Microtask Queue:
// Holds Promise callbacks and other microtasks.
// Microtasks are processed before the next regular task
// when the current JavaScript execution is complete.


// PART 11: FINAL EXECUTION FLOW
//
//              JAVASCRIPT ENGINE
//                      |
//             +--------+--------+
//             |                 |
//          CALL STACK       HEAP MEMORY
//             |                 |
//       Executes code       Stores objects
//             |
//       Execution Context
//             |
//       Synchronous Code
//             |
//       Async operation
//             |
//       Register Callback
//             |
//       Browser APIs / Node.js Runtime
//             |
//       Operation Completes
//             |
//       Callback Becomes Eligible
//             |
//        +----+----------------+
//        |                     |
//   MICROTASK QUEUE        TASK QUEUE
//   Promise callbacks      Timer callbacks
//        |                     |
//        +----------+----------+
//                   |
//               EVENT LOOP
//                   |
//          Coordinates scheduling
//                   |
//               CALL STACK
//                   |
//          Callback Executes
