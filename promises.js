// 1. WHAT IS A PROMISE?

// Promise = An object that represents the future result of an asynchronous operation.

// Simple example:
// Imagine ordering food online.

// 1. You place an order       = Promise created.
// 2. Restaurant prepares food = Pending.
// 3. Food is delivered        = Fulfilled (Resolved).
// 4. Restaurant cancels order = Rejected.

// WHY DO WE NEED PROMISES?

// JavaScript normally executes code line by line.
// But some operations take time.

// Examples:
// - Getting data from a server.
// - Reading files.
// - Database operations.
// - Login requests.
// - Sending OTP.

// We don't want JavaScript to stop everything while waiting for these operations.
// Promise helps us handle the result when it is ready.

// 2. THREE STATES OF A PROMISE

// PENDING   = Operation is still running.
// FULFILLED = Operation completed successfully.
// REJECTED  = Operation failed.

// Important:
// Once a Promise is fulfilled or rejected,its state cannot change again.

// 3. BASIC PROMISE SYNTAX

const myPromise = new Promise(function(resolve, reject) {

    // Perform some asynchronous work here.

    // If everything is successful:
    resolve("Success");

    // If something goes wrong:
    // reject("Something went wrong");

});

// resolve = Successfully completed.
// reject  = Something went wrong.

// IMPORTANT:
// resolve and reject are functions provided by JavaScript. We call them when our operation finishes.

// 4. WHAT IS .THEN()?

// .then() handles the SUCCESSFUL result of a Promise.
// resolve() connects to .then().

// Think:
// resolve()  -> Sends successful result.
// .then()    -> Receives successful result.

// Example:
const promiseOne = new Promise(function(resolve, reject) {

    setTimeout(function() {

        console.log("Async is completed");

        resolve();

    }, 2000);

});

promiseOne.then(function() {

    console.log("Task is completed");

});

// OUTPUT AFTER 2 SECONDS:

// Async is completed
// Task is completed

// HOW DOES THIS WORK?

// 1. Promise is created.
// 2. setTimeout starts its 2-second timer.
// 3. JavaScript continues executing other code.
// 4. After 2 seconds, console.log executes.
// 5. resolve() is called.
// 6. .then() receives the successful completion.
// 7. Its callback executes.

// WHY DOES THE FIRST CONSOLE LOG EXECUTE FIRST?

// Because console.log("Async is completed") is written BEFORE resolve().

// resolve() tells JavaScript that the Promise has successfully completed.

// After that, .then() executes its callback.

// IMPORTANT:
// .then() callbacks execute asynchronously through the Promise microtask queue.

// 5. PASSING DATA THROUGH RESOLVE()

const promise3 = new Promise(function(resolve, reject) {

    setTimeout(function() {

        console.log("Async2 is completed");

        resolve({
            user: "altaf",
            email: "altaf@g.com"
        });

    }, 2000);

});

promise3.then(function(user) {

    console.log(user);

});

// OUTPUT:

// Async2 is completed
// { user: "altaf", email: "altaf@g.com" }

// IMPORTANT:

// resolve() can send data.

// resolve({ user: "altaf" })

// .then() receives that same data.

// .then(function(user) {
//     console.log(user);
// })

// The parameter 'user' receives the resolved object.


// 6. WHAT IS REJECT() AND .CATCH()?
// resolve() = Success.
// reject()  = Failure.

// .catch() handles rejected Promises.

const promise4 = new Promise(function(resolve, reject) {

    setTimeout(function() {

        let error = false;

        if (!error) {

            resolve({
                username: "altaf",
                email: "altaf@g.com"
            });

        } else {

            reject("Something is wrong");

        }

    }, 2000);

});

promise4

.then((user) => {

    console.log(user);

    return user.username;

})

.then((username) => {

    console.log(username);

})

.catch((error) => {

    console.log(error);

});

// IF error = false:

// { username: "altaf", email: "altaf@g.com" }
// altaf

// IF error = true:

// Something is wrong

// WHY DO WE USE .CATCH()?

// Sometimes API requests fail.
// Sometimes the internet disconnects.
// Sometimes the server returns an error.

// .catch() helps us handle these failures instead of leaving errors unhandled.

// 7. WHAT IS PROMISE CHAINING?

// Connecting multiple .then() methods is called Promise Chaining.

// WHY DO WE NEED CHAINING?
// Sometimes one operation depends on another.

// Example:

// 1. Get user details.
// 2. Extract username.
// 3. Get username length.
// 4. Display final result.

// Each .then() receives the result returned by the previous .then().

const promiseChain = Promise.resolve({
    username: "altaf",
    email: "altaf@gmail.com"
});

promiseChain

.then((user) => {

    console.log(user);

    return user.username;

})

.then((username) => {

    console.log(username);

    return username.length;

})

.then((length) => {

    console.log(length);

})

.catch((error) => {

    console.log(error);

});

// OUTPUT:

// { username: "altaf", email: "altaf@gmail.com" }
// altaf
// 5


// IMPORTANT RULES:

// 1. Every .then() returns a NEW Promise.

// 2. Whatever you return inside .then() becomes the value for the next .then().

// 3. If you don't return anything,the next .then() receives undefined.

// 4. If an error occurs in a .then(), the next .catch() can handle it.

// 5. You can use multiple .then() methods to perform multiple operations step by step.

// WHY NOT WRITE EVERYTHING IN ONE .THEN()?

// Because chaining makes code:
// - Easier to read.
// - Easier to maintain.
// - Easier to debug.
// - Easier to divide into steps.

// 8. WHY DO WE USE ASYNC AND AWAIT?

// async and await provide another way to work with Promises.

// They make asynchronous code look similar to normal synchronous code.

// async = Makes a function return a Promise.

// await = Waits for a Promise to settle and gives its fulfilled value.

// IMPORTANT:
// await can only be used inside an async function(or at the top level of supported JavaScript modules).

// YOUR PROMISE5 EXAMPLE:

const promise5 = new Promise(function(resolve, reject) {

    setTimeout(function() {

        let error = false;

        if (!error) {

            resolve({
                username: "javascript",
                email: "altaf@gmail.com"
            });

        } else {

            reject("JS is wrong");

        }

    }, 2000);

});

async function consumePromise5() {

    try {

        const response = await promise5;

        console.log(response);

    } catch (error) {

        console.log(error);

    }

}

consumePromise5();

// HOW DOES THIS WORK?

// 1. consumePromise5() starts.
// 2. await waits for promise5 to settle.
// 3. If resolved, its value goes into response.
// 4. If rejected, execution moves to catch.
// 5. The function continues after the Promise settles.

// IMPORTANT:

// await does NOT block the entire JavaScript application.
// It pauses only the execution of the current async function until the awaited Promise settles.

// 9. WHAT IS TRY AND CATCH?

// try = Write code that might produce an error.
// catch = Handle the error if one occurs.

// Example:

async function example() {

    try {

        let result = await Promise.reject("Something failed");

        console.log(result);

    } catch (error) {

        console.log("Error:", error);

    }

}

example();

// OUTPUT:

// Error: Something failed

// WHY USE TRY/CATCH?

// Without error handling, unexpected failures can interrupt your function.

// try/catch gives us a place to handle errors.

// IMPORTANT:
// For await, use try/catch to handle rejected Promises.

// FETCH API IN JAVASCRIPT
// 1. WHAT IS FETCH?
// - fetch() is a built-in JavaScript Web API.
// - It sends HTTP requests to a server.
// - Used to communicate between frontend and backend.
// - Example: Get users, products, bookings, login, etc.
// - fetch() returns a Promise.

// HOW DOES FETCH WORK?

// STEP 1:
// fetch() sends a request to the server.

// STEP 2:
// Server processes the request.

// STEP 3:
// Server sends a response.

// STEP 4:
// First .then() receives the Response object.

// STEP 5:
// response.json() reads and converts JSON data.
// It ALSO returns a Promise.

// STEP 6:
// Second .then() receives the actual JavaScript data.

// STEP 7:
// .catch() handles rejected Promises.

// 3. BASIC FETCH SYNTAX

fetch("https://example.com/users")

// fetch sends a GET request by default.
// It returns a Promise containing a Response object.

.then((response) => {

    // response = Server's response object.
    // Contains status, headers and response body.

    return response.json();

    // .json() reads the response body and converts JSON
    // into JavaScript data.
    // IMPORTANT: .json() also returns a Promise.
    // IMPORTANT: response.json() IS ALSO ASYNCHRONOUS.
    // That's why we use return response.json().
    // The next .then() waits for this Promise and receives the converted data.

})

.then((data) => {

    // Receives actual converted JavaScript data.
    console.log(data);

})

.catch((error) => {

    // Handles rejected Promises, such as network errors and JSON parsing errors.
    console.log(error);

});


// 4. WHY TWO .THEN() METHODS?

// First .then()  -> Receives Response object.
// response.json() -> Reads and converts response body.
// Second .then() -> Receives actual JavaScript data.

// .json() is asynchronous, so it returns another Promise.
// That's why we use return response.json().


// 5. IMPORTANT: response.ok

// fetch() does not automatically reject for HTTP errors like 404 (Not Found) or 500 (Server Error).
// It generally resolves with a Response object. Therefore, we should check response.ok.
// response.ok:
// true  = HTTP status 200-299.
// false = Other HTTP status codes.

// We manually throw an error when needed.

// 6. FETCH WITH ASYNC/AWAIT (PREFERRED FOR BEGINNERS)

async function getUsers() {

    try {

        // Send GET request and wait for server response.
        const response = await fetch("/api/users");

        // Check HTTP status.
        if (!response.ok) {
            throw new Error("Server error");
        }

        // Read and convert JSON into JavaScript data.
        const data = await response.json();

        // Use the actual data.
        console.log(data);

    } catch (error) {

        // Handle errors.
        console.log(error.message);

    }

}

getUsers();

// 7. FETCH HTTP METHODS

// GET    = Get existing data.
// POST   = Create/send new data.
// PUT    = Replace existing data.
// PATCH  = Partially update existing data.
// DELETE = Delete existing data.

// GET is the default method.

// 8. POST REQUEST EXAMPLE

async function registerUser() {

    try {

        const response = await fetch("/api/register", {

            method: "POST",

            // Tells server that we are sending JSON.
            headers: {
                "Content-Type": "application/json"
            },

            // Converts JavaScript object into JSON string.
            body: JSON.stringify({
                username: "Altaf",
                email: "altaf@gmail.com"
            })

        });

        if (!response.ok) {
            throw new Error("Registration failed");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log(error.message);

    }

}

// 13. WHAT IS PROMISE.ALL()?

// Promise.all() runs multiple Promises concurrently.

// Example:

const promiseA = Promise.resolve("User data");

const promiseB = Promise.resolve("Product data");

const promiseC = Promise.resolve("Order data");

Promise.all([promiseA, promiseB, promiseC])

.then((results) => {

    console.log(results);

})

.catch((error) => {

    console.log(error);

});

// OUTPUT:

// ["User data", "Product data", "Order data"]

// WHY USE PROMISE.ALL()?

// Imagine you need:
// 1. User details.
// 2. Product details.
// 3. Order details.

// Instead of waiting for each operation one after another, you can start all three.

// Promise.all() waits until ALL are fulfilled.

// IMPORTANT:

// If even ONE Promise rejects,
// Promise.all() rejects.

// It does not cancel the other running Promises.

// The results are returned in the SAME ORDER as the Promises were provided,
// not necessarily the order they finished.

// 14. REAL-WORLD PROMISE.ALL() WITH FETCH

async function getAllData() {

    try {

        const [usersResponse, productsResponse] = await Promise.all([

            fetch("https://dummy-json.mock.beeceptor.com/users"),

            fetch("https://dummy-json.mock.beeceptor.com/products")

        ]);

        // Check HTTP status of both responses.

        if (!usersResponse.ok || !productsResponse.ok) {

            throw new Error("Something went wrong");

        }

        // Convert both responses into JavaScript data.

        const [users, products] = await Promise.all([

            usersResponse.json(),

            productsResponse.json()

        ]);

        console.log("Users:", users);

        console.log("Products:", products);

    } catch (error) {

        console.log("Error:", error.message);

    }

}

getAllData();


// WHY IS THIS USEFUL?

// Both API requests start together.

// We don't need to wait for users API before starting products API.

// This can save time when requests are independent.

// 15. FINAL DIFFERENCE: THEN VS ASYNC/AWAIT

// PROMISE + THEN + CATCH:

fetch("https://example.com/api")

.then((response) => response.json())

.then((data) => console.log(data))

.catch((error) => console.log(error));


// ASYNC + AWAIT + TRY/CATCH:

async function getData() {

    try {

        const response = await fetch("https://example.com/api");

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log(error);

    }

}

// Both approaches work with Promises.

// THEN/CATCH = Promise chaining.

// ASYNC/AWAIT = Cleaner way to write Promise-based code.

// Neither approach is automatically faster than the other.

// 16. COMPLETE SUMMARY
// PROMISE:
// Represents the future result of an operation.

// PENDING:
// Operation is still running.

// RESOLVED/FULFILLED:
// Operation completed successfully.

// REJECTED:
// Operation failed.

// resolve():
// Sends successful result.

// reject():
// Sends failure.

// .then():
// Handles successful Promise results.

// .catch():
// Handles rejected Promises.

// .finally():
// Executes after the Promise settles,
// whether successful or rejected.

// PROMISE CHAINING:
// Connecting multiple .then() methods.

// return:
// Sends the result to the next .then().

// async:
// Makes a function return a Promise.

// await:
// Waits for a Promise to settle inside an async function.

// try:
// Contains code that might fail.

// catch:
// Handles errors.

// fetch():
// Sends HTTP requests and returns a Promise.

// response:
// Contains server response information.

// response.json():
// Reads and converts JSON response data.
// Returns another Promise.

// response.ok:
// Checks whether HTTP status is in the 200–299 range.

// Promise.all():
// Runs multiple Promises concurrently.
// Fulfills when all fulfill.
// Rejects if any one rejects.

