/*
MERN DEVELOPER TRAINING — DAY 1 & DAY 2
LOGIC BUILDING + BACKEND FUNDAMENTALS
DAY 1 — CLIENT, SERVER, DATABASE & VALIDATION

1. HOW A WEB APPLICATION WORKS

A web application generally has three major parts:

Frontend (Client)
    |
    | Sends HTTP request
    v
Backend (Server)
    |
    | Processes request and communicates with database
    v
Database
    |
    | Returns data
    v
Backend
    |
    | Sends HTTP response
    v
Frontend
    |
    | Updates the UI


Example: Jungle Wild Safari Enquiry Form

User fills:
    Name
    Email
    Mobile
    Safari destination

React collects the data.
React validates the data.
React sends the request to Express.
Express receives and validates the data again.
Express communicates with MongoDB.
MongoDB stores the data.
Express sends a response.
React displays the result to the user.

2. FRONTEND RESPONSIBILITY

Frontend is responsible for:

- Displaying the user interface.
- Collecting user input.
- Handling user interactions.
- Basic form validation.
- Sending API requests.
- Displaying loading states.
- Displaying success and error messages.
- Updating the UI according to the server response.

Frontend should not directly connect to MongoDB.

Why?

Because database credentials and sensitive business logic
should not be exposed to the browser.

Example:

User enters an invalid email.

React can detect it before sending the request.

This improves the user experience because the user receives
immediate feedback without waiting for the server.

3. BACKEND RESPONSIBILITY

Backend is responsible for:

- Receiving requests.
- Validating incoming data.
- Authentication.
- Authorization.
- Business logic.
- Communicating with the database.
- Handling errors.
- Returning HTTP responses.

Frontend validation is not enough for security.

Why?

A user can bypass React and send a request directly using Postman, curl, or another application.

Therefore, backend validation is mandatory.

4. FRONTEND VALIDATION VS BACKEND VALIDATION

Frontend validation:

Purpose:
    Improve user experience.

Example:
    Check if name is empty.
    Check if email format is valid.
    Check if phone number has the required digits.

Backend validation:

Purpose:
    Protect the server and database.
    Maintain data integrity.
    Enforce business rules.

Example:
    Reject empty names.
    Reject invalid email addresses.
    Reject invalid booking dates.
    Reject unauthorized requests.

IMPORTANT:

Frontend validation is for convenience.
Backend validation is the actual security boundary for accepting or rejecting data.

5. COMPLETE LOGIN REQUEST FLOW

Step 1:
    User enters email and password.

Step 2:
    React collects the credentials.

Step 3:
    React performs basic validation.

Step 4:
    React sends a POST request to the backend.

Step 5:
    Express receives the request.

Step 6:
    Backend validates the incoming data.

Step 7:
    Backend searches for the user in MongoDB.

Step 8:
    Backend compares the entered password with
    the stored password hash using bcrypt.

Step 9:
    If credentials are valid, the backend creates
    an authentication session or token.

Step 10:
    Backend sends the response to React.

Step 11:
    React updates the UI and redirects the user
    according to the authentication result.

6. PASSWORD HASHING

Passwords should not be stored as plain text.

Incorrect:

{
    email: "user@example.com",
    password: "mypassword123"
}

Correct approach:

Store a password hash.

bcrypt hashes the password before storing it.

During login:

    User enters password.
            |
            v
    bcrypt compares entered password
    with stored password hash.
            |
            v
    Password matches?
       /       \
     YES       NO
      |         |
   Login      Reject
   allowed    login


IMPORTANT:

Hashing is not encryption.

Encryption can generally be reversed using a key.

Password hashing is designed to be one-way.

bcrypt does not decrypt the stored password.

7. DATABASE RESPONSIBILITY

MongoDB is responsible for storing and retrieving data.

Example enquiry:

{
    name: "Rahul",
    email: "rahul@example.com",
    destination: "Ranthambore",
    status: "pending"
}

MongoDB does not independently handle the entire
application workflow.

Express controls the application logic and decides
when and how database operations should occur.

8. ERROR HANDLING

An error can occur at different levels.

Frontend:
    Invalid form data.
    Network failure.
    Unexpected response.

Backend:
    Invalid request.
    Authentication failure.
    Business logic failure.
    Database failure.

Database:
    Connection failure.
    Query failure.
    Duplicate key.
    Validation failure.

The backend should handle errors and return an
appropriate response instead of crashing unexpectedly.

9. HTTP RESPONSE STATUS CODES


200 OK

Request successfully processed.

Example:
    Fetch enquiries.
    Update an enquiry successfully.


201 CREATED

A new resource was successfully created.

Example:
    New enquiry stored in MongoDB.


400 BAD REQUEST

Request contains invalid data.

Example:
    Missing name.
    Invalid email.
    Invalid enquiry ID format.


401 UNAUTHORIZED

Authentication is missing or invalid.

Example:
    User is not logged in.


403 FORBIDDEN

User is authenticated but does not have permission.

Example:
    Normal user attempts to access admin functionality.


404 NOT FOUND

Requested resource does not exist.

Example:
    Enquiry ID does not exist in MongoDB.


500 INTERNAL SERVER ERROR

Unexpected server-side failure.

Example:
    Unexpected database or application error.


IMPORTANT:

The status code should represent the actual outcome
of the operation.

DAY 1 — REQUEST FLOW LOGIC

USER
 |
 | Fills form
 v
REACT
 |
 | Frontend validation
 |
 | If invalid:
 |     Show validation message
 |     Stop request
 |
 | If valid:
 |     Send HTTP request
 v
EXPRESS
 |
 | Backend validation
 |
 | If invalid:
 |     Return 400
 |
 | If valid:
 |     Execute business logic
 v
MONGODB
 |
 | Store or retrieve data
 v
EXPRESS
 |
 | Return HTTP response
 v
REACT
 |
 | Update UI
 |
 | Display success/error

DAY 2 — HTTP, REST API & DEBUGGING
1. WHAT IS HTTP?

HTTP stands for Hypertext Transfer Protocol.

It is a communication protocol used by clients and servers to exchange information.

Example:

React
    |
    | HTTP Request
    v
Express Server
    |
    | HTTP Response
    v
React


HTTPS is HTTP secured using TLS.

HTTPS helps protect communication from being read or modified by unauthorized parties while in transit.

2. WHAT IS AN API?

API stands for Application Programming Interface.

An API provides a way for different software systems to communicate with each other.

In a MERN application:

React communicates with Express through APIs.

React does not directly access MongoDB.

Example:

React:
    Axios.get("/api/enquiries")

Express:
    Receives the request.
    Processes it.
    Communicates with MongoDB.
    Returns the response.

3. WHAT IS A REST API?

REST is an architectural style used to design APIs.

A REST-style API commonly uses:

    HTTP methods
    Resource-based URLs
    HTTP status codes
    Request and response data

Example resource:

Enquiries

Possible endpoints:

GET     /api/enquiries
POST    /api/enquiries
GET     /api/enquiries/:id
PUT     /api/enquiries/:id
PATCH   /api/enquiries/:id
DELETE  /api/enquiries/:id

4. HTTP METHODS

GET

Purpose:
    Retrieve data.

Example:

GET /api/enquiries

Logic:

    Client requests enquiries.
            |
            v
    Express receives GET request.
            |
            v
    Express queries MongoDB.
            |
            v
    MongoDB returns enquiries.
            |
            v
    Express sends response.
            |
            v
    React displays enquiries.


POST

Purpose:
    Create a new resource.

Example:

POST /api/enquiries

Logic:

    Client sends enquiry data.
            |
            v
    Backend validates data.
            |
            v
    Backend creates enquiry.
            |
            v
    MongoDB stores enquiry.
            |
            v
    Backend returns 201 Created.


PUT

Purpose:
    Generally replace an existing resource.

Example:

PUT /api/enquiries/123

The client generally sends the complete representation of the resource to replace.

Think:

    Replace the existing resource.

PATCH

Purpose:
    Partially update an existing resource.

Example:

PATCH /api/enquiries/123

Request body:

{
    status: "confirmed"
}

Logic:

    Find enquiry.
            |
            v
    Update only the status.
            |
            v
    Return updated enquiry.


DELETE

Purpose:
    Delete a resource.

Example:

DELETE /api/enquiries/123

Logic:

    Find enquiry.
            |
            v
    Delete enquiry.
            |
            v
    Return appropriate response.

5. PUT VS PATCH

PUT:

Generally replaces the complete resource.

PATCH:

Updates selected fields.

Example existing enquiry:

{
    name: "Rahul",
    email: "rahul@example.com",
    status: "pending"
}


PUT:

Client may send:

{
    name: "Rahul",
    email: "rahul@example.com",
    status: "confirmed"
}

The resource is generally replaced by the
provided representation.


PATCH:

Client sends:

{
    status: "confirmed"
}

Only the status needs to be changed.

Memory trick:

PUT = Replace.

PATCH = Modify a part.

6. REQUEST ANATOMY
An HTTP request may contain:

1. Method
2. URL
3. Headers
4. Body

Example:

POST /api/enquiries

Headers:

Content-Type: application/json

Body:

{
    name: "Rahul",
    email: "rahul@example.com"
}

Method:

    What action is being requested?

URL:

    Which resource is being accessed?

Headers:

    Additional information about the request.

Body:

    Data being sent to the server.

7. RESPONSE ANATOMY

An HTTP response contains:

1. Status code
2. Headers
3. Body

Example:

Status:

    201 Created
Body:

{
    message: "Enquiry created successfully",
    enquiry: {
        name: "Rahul",
        email: "rahul@example.com"
    }
}

Status code:

    Communicates the outcome of the request.

Response body:

    Contains information returned to the client.

8. COMMON HTTP STATUS CODES

200 = OK

Request successfully processed.

201 = Created

New resource created successfully.

204 = No Content

Request successfully processed.
No response body is returned.

400 = Bad Request

Invalid request data.

401 = Unauthorized

Authentication missing or invalid.

403 = Forbidden

Access is not permitted.

404 = Not Found

Requested resource does not exist.

409 = Conflict

Request conflicts with existing data or state.

Example:

Duplicate email when uniqueness is required.

500 = Internal Server Error

Unexpected server-side error.

502 = Bad Gateway

Gateway received an invalid response from an upstream server.

503 = Service Unavailable

Service temporarily unavailable.

504 = Gateway Timeout

Gateway did not receive a timely response from an upstream server.

9. IMPORTANT STATUS CODE LOGIC

Example:

User tries to update a non-existing enquiry.

Request:

PATCH /api/enquiries/123

If the enquiry does not exist:

    Return 404 NOT FOUND.

If the ID format is invalid:

    Return 400 BAD REQUEST.

If the enquiry exists and is successfully updated:

    Return 200 OK.

If the server encounters an unexpected error:

    Return 500 INTERNAL SERVER ERROR.


IMPORTANT:

A request being technically valid does not mean the requested resource exists.

A 404 is not automatically a frontend bug.

It may simply mean the requested resource does not exist.

DAY 2 — DEBUGGING LOGIC
1. HOW A DEVELOPER SHOULD DEBUG

Do not immediately start changing code.

Follow this process:

STEP 1 — REPRODUCE

    Can you consistently reproduce the issue?

STEP 2 — OBSERVE

    What exactly is happening?

    What did you expect?

    What actually happened?

STEP 3 — INSPECT

    Check browser console.
    Check Network tab.
    Check request URL.
    Check request method.
    Check request payload.
    Check response status.
    Check response body.
    Check backend terminal.
    Check database.

STEP 4 — IDENTIFY

    Find the actual cause.

STEP 5 — FIX

    Correct the cause instead of hiding the symptom.

STEP 6 — RETEST

    Test the successful case.

    Test the failed case.

    Test edge cases.

    Ensure the fix did not break another feature.

MEMORY:

    Reproduce
        |
        v
    Observe
        |
        v
    Inspect
        |
        v
    Identify
        |
        v
    Fix
        |
        v
    Retest

2. DEBUGGING A 500 ERROR
Suppose React displays:

    Internal Server Error

Do not immediately assume React is responsible.

Check:

1. Browser Network tab.
2. Request URL.
3. HTTP method.
4. Request payload.
5. Response body.
6. Express route.
7. Middleware.
8. Controller logic.
9. Database connection.
10. MongoDB query.
11. Backend terminal logs.

A 500 response means the server reports an unexpected failure.

The actual cause may be:

    Incorrect code.
    Incorrect configuration.
    Database failure.
    Unexpected data.
    Missing error handling.

3. BUG VS ERROR RESPONSE

BUG:

    A defect in code, logic, or configuration.

Example:

    Developer forgets to check whether the enquiry exists before returning success.

ERROR RESPONSE:

    An API response communicating that an operation failed or could not be completed.

Example:

    User enters an invalid email.

    Backend returns 400 Bad Request.

This does not necessarily mean the application has a bug.

The application may be behaving correctly.

DAY 2 — LOGIC BUILDING EXERCISE

SCENARIO:

Admin wants to update an enquiry status.

Existing backend code:

app.patch("/api/enquiries/:id", async (req, res) => {

    const enquiry = await Enquiry.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
    );

    res.status(200).json(enquiry);

});

WHAT IS WRONG WITH THIS CODE?

PROBLEM 1:

    No try/catch.

    A database error may cause an unhandled failure
    or prevent a proper response from being returned.

PROBLEM 2:

    No validation of the ID.
    An invalid MongoDB ObjectId may cause an error.

PROBLEM 3:

    No validation of status.
    Client may send an unexpected status.
    Example:

    {
        status: "banana"
    }

PROBLEM 4:

    No check whether enquiry exists.

    findByIdAndUpdate() may return null.


PROBLEM 5:

    Code always sends 200.

    Even when enquiry is null.

    Therefore frontend may mistakenly believe
    the enquiry was updated successfully.

CORRECT LOGIC

1. Receive ID from URL.

2. Receive status from request body.

3. Validate ID format.

4. Validate status.

5. Find and update enquiry.

6. Check whether enquiry exists.

7. If no enquiry exists:
       Return 404.

8. If enquiry exists and is updated:
       Return 200.

9. If unexpected error occurs:
       Return 500.


IMPROVED CODE

app.patch("/api/enquiries/:id", async (req, res) => {

    try {

        const { id } = req.params;
        const { status } = req.body;

         Validate ID format
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid enquiry ID"
            });
        }

         Validate status
        const allowedStatuses = [
            "pending",
            "confirmed",
            "cancelled"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        Update enquiry
        const enquiry = await Enquiry.findByIdAndUpdate(
            id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        Check whether enquiry exists
        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        Successful update
        return res.status(200).json({
            message: "Enquiry updated successfully",
            enquiry
        });

    } catch (error) {

        console.error("Update enquiry error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });

    }

});

WHY IS THIS CODE BETTER?

It validates the input.

It checks the ID format.

It checks the allowed status.

It enables Mongoose update validators.

It checks whether the enquiry actually exists.

It returns 404 when the resource is missing.

It returns 200 only when the update succeeds.

It handles unexpected errors.

IMPORTANT:

    No exception does not automatically mean the business operation succeeded.

    Always verify the result of the operation.

DAY 2 — INTERVIEW ANSWER

QUESTION:
Explain how your MERN application handles an enquiry.


ANSWER:

"When a user submits an enquiry, React collects the form data and performs basic frontend validation.

If the data is valid, React sends a POST request to the Express backend.

The backend independently validates the incoming data and executes the business logic.

If the enquiry is valid, Express stores it in MongoDB.

After successful creation, the backend returns a 201 Created response.

React then handles the response and displaysa success message to the user.

If any validation or server-side error occurs,the backend returns an appropriate status code
and React displays the relevant error message."

DAY 1 & DAY 2 — IMPORTANT DEVELOPER MINDSET
1. Never trust frontend validation alone.

2. Never expose database credentials in frontend code.

3. Never assume a request succeeded just because the frontend sent it.

4. Always inspect the server response.

5. Use appropriate HTTP methods.

6. Use appropriate status codes.

7. Validate data before database operations.

8. Check whether a resource exists before reporting a successful update or deletion.

9. Do not blindly change code when debugging.

10. Reproduce the issue before fixing it.

11. Understand WHY the code is failing.

12. Retest after fixing the issue.

13. An API response and a code bug are not necessarily the same thing.

14. A valid request may still return 404 if the requested resource does not exist.

15. A 200 response should reflect the actual successful outcome of the operation.
*/
/*

DAY 3 — ASYNCHRONOUS JAVASCRIPT
TRAINING: SOUND LIKE AN EXPERIENCED MERN DEVELOPER

OBJECTIVES
1. Understand synchronous vs asynchronous execution.
2. Understand the Call Stack.
3. Understand setTimeout().
4. Understand the Event Loop.
5. Understand Promises.
6. Understand async/await.
7. Understand Microtask Queue.
8. Understand how Node.js handles multiple requests.
9. Debug asynchronous code logically.
10. Explain asynchronous JavaScript confidently in interviews.

1. SYNCHRONOUS JAVASCRIPT
Synchronous code executes one statement at a time, in order.
The next statement waits for the current statement to finish.
Example:

console.log("A");
console.log("B");
console.log("C");

Output:
A
B
C

Execution:
1. A executes.
2. B executes.
3. C executes.

Think of it like standing in a queue.

Person 1 finishes.
Person 2 gets their turn.
Person 3 gets their turn.

Nobody skips ahead.

2. ASYNCHRONOUS JAVASCRIPT
Asynchronous operations allow JavaScript to initiate an operation that may take time without blocking the current JavaScript
execution while waiting for its completion.

Examples:

- MongoDB database queries
- API requests
- Reading files
- Network requests
- Sending emails

Example:

console.log("A");

setTimeout(() => {
    console.log("B");
}, 2000);

console.log("C");

Output:

A
C
B

WHY?

1. A executes immediately.
2. setTimeout schedules its callback.
3. JavaScript continues executing.
4. C executes.
5. B executes when the callback becomes eligible to run and the JavaScript execution can process it.
IMPORTANT:

JavaScript does not need to sit idle while waiting for asynchronous operations.

3. THE CALL STACK

The Call Stack keeps track of function calls during execution.

When a function is called:
    It is PUSHED onto the Call Stack.

When a function finishes:
    It is POPPED from the Call Stack.

Terminology:

PUSH:
Add a function to the Call Stack.

POP:
Remove a completed function from the Call Stack.

STACK FRAME:
The execution context associated with a function call.

Example:

function first() {
    console.log("First");
    second();
}

function second() {
    console.log("Second");
    third();
}

function third() {
    console.log("Third");
}

first();

Execution:

1. first() enters the Call Stack.
2. first() calls second().
3. second() enters the Call Stack.
4. second() calls third().
5. third() enters the Call Stack.
6. third() finishes and is removed.
7. second() finishes and is removed.
8. first() finishes and is removed.

Output:

First
Second
Third

Call Stack visualization:

When first() executes:

    first()
    Global

When second() executes:

    second()
    first()
    Global

When third() executes:

    third()
    second()
    first()
    Global

After third() finishes:

    second()
    first()
    Global

After second() finishes:

    first()
    Global

After first() finishes:
    Global

IMPORTANT:

Long-running synchronous JavaScript occupies the Call Stack and can prevent the Event Loop from processing callbacks
until that execution finishes.

4. SETTIMEOUT() AND THE EVENT LOOP

Example:

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

Output:

A
C
B

WHY DOES B NOT EXECUTE IMMEDIATELY?

Because setTimeout(..., 0) does not mean execute immediately.

It means the callback becomes eligible after the timer threshold, but it still needs to wait until the current synchronous execution
finishes and the runtime can process the callback.

Execution:

1. A executes.
2. The timer callback is scheduled.
3. C executes.
4. Synchronous execution completes.
5. The callback becomes eligible to execute.
6. B executes.

EVENT LOOP — BASIC MENTAL MODEL

Synchronous JavaScript
        |
        v
    Call Stack
        |
        v
Current synchronous execution finishes
        |
        v
Runtime coordinates pending callbacks
        |
        v
Callback becomes eligible to execute
        |
        v
Callback executes when the stack and runtime scheduling allow it

IMPORTANT:

0 milliseconds does not mean zero execution delay.

5. PROMISES
A Promise represents the eventual outcome of an asynchronous operation.

A Promise has 3 states:

1. PENDING
   The operation is still in progress.

2. FULFILLED
   The operation completed successfully.

3. REJECTED
   The operation failed.

Example:

const enquiryPromise = Enquiry.findById("123");

Enquiry.findById() returns a Promise.

We don't immediately know:

- Whether the enquiry will be found.
- Whether MongoDB will respond.
- Whether the database connection will fail.

PROMISE HANDLING:

Enquiry.findById("123")
    .then((enquiry) => {
        console.log(enquiry);
    })
    .catch((error) => {
        console.log(error);
    });


.then()

Handles successful Promise fulfillment.

.catch()

Handles Promise rejection.

.finally()

Executes after the Promise settles, whether fulfilled or rejected.

PROMISE FLOW:

Database operation starts
          |
          v
       Promise
          |
      +---+---+
      |       |
   Success   Failure
      |       |
   .then()  .catch()

6. ASYNC AND AWAIT

async/await makes asynchronous code easier to read by allowing us to write it in a sequential style.

WITHOUT ASYNC/AWAIT:

Enquiry.findById("123")
    .then((enquiry) => {
        console.log(enquiry);
    })
    .catch((error) => {
        console.log(error);
    });


WITH ASYNC/AWAIT:

async function getEnquiry() {

    try {

        const enquiry = await Enquiry.findById("123");

        console.log(enquiry);

    } catch (error) {

        console.log(error);

    }

}
getEnquiry();


ASYNC:
Declares an asynchronous function.
An async function returns a Promise.

AWAIT:

Waits for the awaited Promise to settle before continuing the execution of that async function.

It does not freeze the entire Node.js server.
While an asynchronous operation is pending, Node.js can make progress on other eligible work.

TRY:
Contains the code that may result in an error.

CATCH:
Handles errors when execution inside try throws,including rejection of an awaited Promise.

IMPORTANT:
await does not block the entire Node.js server.

It suspends the progress of the current async function at the await expression while the awaited operation is pending.

7. PROMISE MICROTASK QUEUE

Example:

console.log("Start");

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");

Output:

Start
End
Promise

WHY?

1. Start executes immediately.
2. The Promise callback is scheduled as a microtask.
3. End executes immediately.
4. Synchronous execution completes.
5. JavaScript processes the pending Promise microtask.
6. Promise executes.

QUEUE DIFFERENCE:

Synchronous code:
    Call Stack

Promise callbacks:
    Microtask Queue

Timer callbacks:
    Timer/task callback scheduling

IMPORTANT:

Promise callbacks such as .then() are scheduled as microtasks.

In this example, Promise microtasks are processed before timer callbacks once the synchronous execution completes.

8. ASYNC VS SETTIMEOUT

Example:

console.log("A");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});
console.log("B");

Output:

A
B
Promise
Timer

WHY?

1. A executes synchronously.
2. Timer callback is scheduled.
3. Promise callback is scheduled as a microtask.
4. B executes synchronously.
5. Synchronous code finishes.
6. Promise microtask executes.
7. Timer callback executes when eligible.

RULE:

Synchronous code executes first.

Promise microtasks are processed before timer callbacks in this example.

9. REAL MERN DEVELOPER EXAMPLE

PROJECT: JUNGLE WILD SAFARI

Admin wants to update an enquiry's status.

Example:

app.patch("/api/enquiries/:id", async (req, res) => {

    try {

        const enquiry = await Enquiry.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            {
                new: true
            }
        );

        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        return res.status(200).json({
            message: "Enquiry updated successfully",
            enquiry
        });

    } catch (error) {

        return res.status(500).json({
            message: "Internal server error"
        });

    }

});

DEVELOPER THINKING:

When I see:

const enquiry = await Enquiry.findByIdAndUpdate(...);

I should think:

1. This is a database operation.
2. The database response may take time.
3. The operation returns a Promise.
4. await waits for the Promise to settle.
5. If successful, the result is assigned to enquiry.
6. If the Promise rejects, execution enters catch.
7. If the result is null, no matching document was found.
8. I should check the result before sending success.
9. I should return the appropriate HTTP response.
10. I should never send success blindly.

10. HOW NODE.JS HANDLES MULTIPLE REQUESTS

Suppose 3 users send requests at the same time.

USER A:
Requests safari information.

USER B:
Submits an enquiry.

USER C:
Requests blog posts.

Node.js doesn't have to wait for User A's database response before it can start making progress on User B's request.

Node.js uses an event-driven, non-blocking I/O model.

When a request initiates an asynchronous database operation:

1. Node.js initiates the database operation.
2. The operation waits for the external I/O response.
3. JavaScript can make progress on other eligible work.
4. Other requests can be processed.
5. When the database operation completes,
   the relevant continuation can resume.
6. The response can then be sent.

EXAMPLE:

app.get("/parks", async (req, res) => {

    const parks = await Park.find();

    res.json(parks);

});

app.post("/enquiry", async (req, res) => {

    const enquiry = await Enquiry.create(req.body);

    res.status(201).json(enquiry);

});

If /parks is waiting for MongoDB,
Node.js can continue making progress on other requests.

IMPORTANT:
Node.js is not unlimited.
CPU-intensive synchronous code can block the Event Loop and delay other requests.

INTERVIEW ANSWER:

Node.js uses an event-driven, non-blocking I/O model.
When a request initiates a database operation,Node.js doesn't need to block the entire server
while waiting for the database response.

It can continue making progress on other requests and resume the relevant operation when the database
response becomes available.

This allows Node.js to handle concurrent I/O efficiently.

11. ASYNC DEBUGGING CHECKLIST

When an asynchronous operation fails,do not randomly change the code.

Check the following:

1. Is the function actually being called?

2. Is the Promise returned correctly?

3. Is the Promise awaited where required?

4. Is the asynchronous operation completing?

5. Is the response data correct?

6. Is the error being caught?

7. Is the response being sent at the correct time?

8. Are multiple responses being sent?

9. Is synchronous blocking code delaying execution?

10. Is the actual result different from what I expected?

COMMON ASYNC BUGS:

BUG 1:
Missing await

Result:
Code may continue before the Promise settles.

BUG 2:
Missing return

Result:
The caller may not receive the expected result.

BUG 3:
Missing try/catch

Result:
Errors may not be handled as intended.

BUG 4:
Incorrect Promise chain

Result:
Data or errors may be handled incorrectly.

BUG 5:
Sending response too early

Result:
Frontend may receive incorrect or incomplete data.

BUG 6:
Sending response twice

Result:
Express may throw:

Cannot set headers after they are sent

BUG 7:
Blocking synchronous code

Result:
Other requests may be delayed.

12. DEBUGGING A REAL API

BUGGY CODE:

app.get("/api/parks", async (req, res) => {

    const parks = Park.find();

    res.status(200).json(parks);

});

PROBLEM:

Park.find() returns a Promise.

Because await is missing, parks contains the Promise instead of the resolved park data.

The frontend may receive the wrong data.

IMPORTANT:

This does not necessarily throw a TypeError.

The code may execute successfully but still produce incorrect output.

NOT EVERY BUG CAUSES AN EXCEPTION.

CORRECT CODE:

app.get("/api/parks", async (req, res) => {

    try {

        const parks = await Park.find();

        return res.status(200).json(parks);

    } catch (error) {

        console.error("Fetch parks error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });

    }

});

WHY DOES await FIX IT?

const parks = await Park.find();

If successful:

parks = [park1, park2, park3];

If the operation rejects:

Execution enters the catch block.

DEBUGGING PRINCIPLE:

A program can run without throwing an error and still produce the wrong result.

Always inspect the actual value returned.

13. DAY 3 EXERCISE 1 — OUTPUT PREDICTION

CODE:

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

setTimeout(() => {
    console.log("D");
}, 0);

console.log("E");

CORRECT OUTPUT:

A
C
E
B
D

WHY?

A, C, E are synchronous.

B and D are timer callbacks.

Both callbacks are scheduled.

After synchronous execution completes, the callbacks execute in their scheduling order here.

B was scheduled before D.

14. DAY 3 EXERCISE 2 — CALL STACK

CODE:

function start() {
    console.log("1");
    process();
}

function process() {
    console.log("2");
    finish();
}

function finish() {
    console.log("3");
}

start();

console.log("4");


CORRECT OUTPUT:

1
2
3
4


CALL STACK:

start()
    |
    v
process()
    |
    v
finish()


finish() completes first.

Then process() completes.

Then start() completes.

Finally, console.log("4") executes.

CORRECT TERMINOLOGY:

JavaScript executes function calls using the Call Stack.

When a function is called,its execution context is pushed onto the stack.

When the function completes, it is popped off the stack.

15. DAY 3 EXERCISE 3 — PROMISE LOGIC

CODE:

console.log("Start");

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");


CORRECT OUTPUT:

Start
End
Promise

WHY?

The Promise callback is scheduled as a microtask.

Synchronous code continues executing first.

After the synchronous execution finishes, the Promise microtask is processed.

The logic was correct.

I need to understand the Microtask Queue instead of simply saying:

"Promises are asynchronous."

16. DAY 3 EXERCISE 4 — DEBUGGING

BUGGY CODE:

app.get("/api/parks", async (req, res) => {

    const parks = Park.find();

    res.status(200).json(parks);

});

BUG:

Missing await.

WHY?

Park.find() returns a Promise.

Without await, parks contains the Promise instead of the resolved data.

FIX:

const parks = await Park.find();

ERROR HANDLING:

try {

    const parks = await Park.find();

    return res.status(200).json(parks);

} catch (error) {

    console.error(error);

    return res.status(500).json({
        message: "Internal server error"
    });

}

STRENGTH:
I identified the practical fix.

WEAKNESS:

I incorrectly assumed the missing await would necessarily throw a TypeError.

REMEMBER:
Sometimes code doesn't crash.

It simply returns the wrong result.

17. DAY 3 EXERCISE 5 — INTERVIEW ANSWER

QUESTION:

How does Node.js handle multiple incoming requests when it is waiting for a database response?

MY ORIGINAL ANSWER:

Node.js uses an event-driven model instead of blocking.
The code continues while waiting for the database response.

INTERVIEW-READY ANSWER:

Node.js uses an event-driven, non-blocking I/O model.

When a request initiates a database operation,
Node.js doesn't need to block the entire server while waiting for the database response.

It can continue processing other requests and resume the relevant operation
when the database response becomes available.

This allows it to handle concurrent I/O efficiently.

20. DAY 3 FINAL REVISION
SYNCHRONOUS:
Code executes sequentially.
The next statement waits for the current statement.

ASYNCHRONOUS:
Operations can be initiated without blocking JavaScript while waiting for completion.

CALL STACK:
Tracks active function calls.

PUSH:
Adds a function call to the stack.

POP:
Removes a completed function call.

EVENT LOOP:

Coordinates the processing of eligible asynchronous callbacks after synchronous execution.

PROMISE:
Represents the eventual outcome of an asynchronous operation.

PROMISE STATES:
Pending
Fulfilled
Rejected

.then():

Handles fulfillment.

.catch():

Handles rejection.

.finally():

Executes after the Promise settles.

ASYNC:
Declares an asynchronous function.An async function returns a Promise.

AWAIT:
Waits for an awaited Promise to settle within the async function.
It does not block the entire Node.js server.

MICROTASKS:
Promise callbacks such as .then()are scheduled as microtasks.

NODE.JS:
Uses an event-driven, non-blocking I/O model.
It can make progress on other requests while asynchronous I/O is pending.

DEBUGGING:
Do not assume the code crashed.
Inspect the actual value.
A Promise is not the same as its resolved value.
Missing await may cause incorrect output without throwing an error.

21. HOW I SHOULD THINK DURING INTERVIEWS
When I see:
await Model.find();
I should think:

1. This is an asynchronous database operation.
2. It returns a Promise.
3. await waits for the Promise to settle.
4. The async function pauses at this point.
5. Node.js can make progress on other eligible work.
6. When the Promise settles, the function resumes.
7. If successful, I receive the resolved data.
8. If rejected, I handle the error.
9. I verify the result before sending the response.

When I see:

setTimeout();

I should think:

1. The callback is being scheduled.
2. It does not execute immediately.
3. Synchronous code continues.
4. The callback becomes eligible after the timer threshold.
5. It executes when the runtime can process it.

When I see:

Promise.then();

I should think:

1. The Promise callback is scheduled as a microtask.
2. Synchronous code executes first.
3. The microtask is processed after synchronous execution.

*/
/*
DAY 4 — SCOPE, HOISTING, TDZ & CLOSURES

1. VAR, LET AND CONST
var:
- Function-scoped.
- Can be redeclared.
- Can be reassigned.
- Does not respect block scope.

let:
- Block-scoped.
- Can be reassigned.
- Cannot be redeclared in the same scope.

const:
- Block-scoped.
- Cannot be reassigned.
- Must be initialized when declared.

Best practice:
- Use const by default.
- Use let when reassignment is required.
- Avoid var in modern JavaScript.

2. SCOPE

Scope determines where a variable can be accessed.

Types of scope:
- Global scope
- Function scope
- Block scope

let and const respect block scope.
var ignores block scope but respects function scope.

Example:

var a = 10;

if (true) {
    var a = 20;
    let b = 30;
}

console.log(a); // 20
console.log(b); // ReferenceError

Reason:
- var is not restricted to the if block.
- let is restricted to the block in which it is declared.

3. HOISTING

Hoisting is JavaScript's behavior of processing declarations during the creation of an execution context before executing
the code.

var:
- Hoisted.
- Initialized with undefined.

let and const:
- Hoisted but not initialized immediately.
- Cannot be accessed before initialization.

Example:

console.log(a); // undefined
var a = 10;

JavaScript behaves conceptually like:

var a;
console.log(a);
a = 10;

4. TEMPORAL DEAD ZONE (TDZ)
The TDZ is the period between entering a scope and initializing
a let or const variable.

Accessing the variable during this period causes a ReferenceError.

Example:

console.log(a); // ReferenceError
let a = 10;

5. FUNCTION HOISTING
Function declarations can be called before their declaration.

Example:

greet();

function greet() {
    console.log("Hello");
}

Output: Hello

Function declarations are available before their position in the code during execution context creation.

However, function expressions assigned to let or const cannot be accessed before initialization.

6. LEXICAL SCOPE
Lexical scope means a function can access variables from the scope in which it was physically written.

An inner function can access:
1. Its own variables.
2. Variables from its outer scope.
3. Global variables.

Example:

const name = "Altaf";

function outer() {
    let city = "Mumbai";

    function inner() {
        console.log(name);
        console.log(city);
    }

    inner();
}

7. CLOSURES
A closure occurs when a function retains access to variables from its surrounding lexical scope, even after the outer
function has finished executing.

Example:

function outer() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3

Why does this work?

- outer() executes once.
- count is initialized to 0.
- The inner function is returned.
- The inner function retains access to count.
- count is not reset every time counter() is called.

Closures are useful for:
- Preserving state.
- Data privacy.
- Event handlers.
- Callbacks.
- React hooks and state-related logic.

8. VARIABLE ACCESS & FUNCTION SCOPE
Variables declared inside a function cannot normally be accessed outside that function.

Example:

function createUser() {
    let username = "Altaf";
    return username;
}

const user = createUser();

console.log(user); // Altaf

console.log(username); // ReferenceError

Reason:username belongs to createUser's local scope.

9. COMMON INTERVIEW MISTAKES
- Thinking var respects block scope.
- Confusing undefined with ReferenceError.
- Thinking hoisting literally moves code.
- Forgetting that let and const have a TDZ.
- Assuming closures create a new variable every time.
- Forgetting that a closure can preserve state.
- Confusing function scope with block scope.

10. INTERVIEW ANSWER — CLOSURE
A closure is a function that retains access to variablesfrom its surrounding lexical scope, even after the outer
function has finished executing.

Closures are useful for maintaining state, data privacy,callbacks, and event handling.
*/

// DAY 5 – OBJECTS, REFERENCES, THIS, NEW, PROTOTYPES & OOP (COMPLETE NOTES)

// 1. OBJECTS (Think: A Contact Card)
// - An object groups related data using key: value pairs.
// - Keys are labels (properties), values are the actual data.

// const user = {
//   name: "Rahul",
//   age: 25
// };

// user.name;            // Read using dot (most common)
// user["age"];          // Read using brackets (useful when key is in a variable)
// user.city = "Mumbai"; // Add a new property
// user.age = 26;        // Update an existing property
// delete user.city;     // Delete a property

// - IMPORTANT: "const" locks the variable, NOT the data inside the object.
//   user.age = 30;  // Allowed (editing inside the card)
//   user = {};      // Error! (cannot replace the whole card)

// [BONUS - VERY COMMON IN MERN]
// Object Destructuring (quick way to pull values out):
// const { name, age } = user; // name = "Rahul", age = 26

// Useful Built-in Object Helpers:
// Object.keys(user);    // ["name", "age"]          -> array of all keys
// Object.values(user);  // ["Rahul", 26]            -> array of all values
// Object.entries(user); // [["name","Rahul"], ...]  -> array of [key, value] pairs


// 2. OBJECT REFERENCES (Think: Sharing a Google Doc Link)
// const a = { name: "Rahul" };
// const b = a;

// b.name = "Amit";
// console.log(a.name); // "Amit"

// - Writing "b = a" does NOT create a second copy of the object.
// - Both "a" and "b" point to the EXACT SAME object in memory.
// - Changing the object through "b" changes it for "a" too.

// [GOTCHA] Comparing two objects checks their LINK, not their content:
// console.log({ a: 1 } === { a: 1 }); // false (two separate objects in memory)
// console.log(a === b);               // true  (both point to the same link)


// 3. SHALLOW COPY vs DEEP COPY (Think: Photocopying a Folder)
// const user1 = {
//   name: "Rahul",
//   address: { city: "Mumbai" } // Nested object inside user1
// };

// SHALLOW COPY ({ ...spread }):
// const user2 = { ...user1 };
// user2.name = "Amit";          // Safe: top-level property was copied
// user2.address.city = "Pune";  // Danger: nested folder is still a shared link!

// console.log(user1.name);         // "Rahul" (unchanged)
// console.log(user1.address.city); // "Pune"  (accidentally changed!)

// - Shallow copy = photocopying ONLY the front page of a folder.
//   Top details are separate, but inner folders are still shared links.

// DEEP COPY (structuredClone):
// const copy = structuredClone(user1);
// copy.address.city = "Delhi";
// console.log(user1.address.city); // Still "Mumbai" (100% independent!)

// - Deep copy = photocopying the ENTIRE folder and every page inside it.
// - Note: structuredClone works on data (objects, arrays, dates), NOT functions.


// 4. THIS KEYWORD (Think: The word "I" — depends on who is speaking)
// const user = {
//   name: "Rahul",
//   greet() {
//     console.log(this.name);
//   }
// };

// user.greet(); // "Rahul"

// - Rule of thumb: Look at what is to the LEFT of the dot.
//   "user.greet()" -> "user" is on the left, so "this" = user.

// [COMMON TRAP] Regular Function vs Arrow Function:
// const person = {
//   name: "Rahul",
//   regularGreet: function () {
//     console.log(this.name); // "Rahul" -> gets its own "this" from person
//   },
//   arrowGreet: () => {
//     console.log(this.name); // undefined -> arrow functions DO NOT have their own "this"
//   }                         // They borrow "this" from the outer scope (window/global).
// };

// - Tip: Never use arrow functions as top-level object methods if you need "this".
// - DO use arrow functions INSIDE methods (like inside setTimeout) so they keep the parent method's "this".


// 5. CONSTRUCTOR FUNCTIONS (Think: A Cookie Cutter / Blueprint)
// function User(name) {
//   this.name = name;
// }

// const user1 = new User("Rahul");
// const user2 = new User("Amit");

// - Blueprint to stamp out many similar objects without repeating yourself.
// - By convention, constructor names always start with a Capital Letter.


// 6. WHAT DOES "new" DO? (Think: The Factory Worker)
// const user = new User("Rahul");

// Putting "new" in front automatically does 4 invisible steps:
// 1. Creates a brand-new empty object: {}
// 2. Connects it to User's shared toolbox (User.prototype)
// 3. Runs User("Rahul") with "this" pointing to that new empty object
// 4. Automatically returns the finished object to you

// [GOTCHA] What if you forget "new"?
// const badUser = User("Rahul"); // Returns undefined! (And throws error in strict mode)
// - Exception: If a constructor manually returns another object, JS returns that instead.


// 7. PROTOTYPES (Think: A Shared Family Toolbox)
// function User(name) {
//   this.name = name;
// }

// User.prototype.greet = function () {
//   console.log("Hello", this.name);
// };

// const user1 = new User("Rahul");
// const user2 = new User("Amit");

// user1.greet(); // Hello Rahul
// user2.greet(); // Hello Amit
// console.log(user1.greet === user2.greet); // true (exact same function!)

// - Giving 1,000 users their own copy of greet() wastes memory.
// - Instead, JS puts greet() in ONE shared toolbox (User.prototype).
// - PROTOTYPE CHAIN: When you call user1.greet():
//   Step 1: JS checks inside user1 -> not found.
//   Step 2: JS checks User.prototype -> found! Runs it.
//   Step 3: If still not found, checks Object.prototype -> then null (stops).
// - Object.getPrototypeOf(user1) lets you inspect user1's linked toolbox.


// 8. OOP – OBJECT-ORIENTED PROGRAMMING (With Code Examples!)
// OOP organizes code around real-world objects using 4 core principles:

// --- 1. ENCAPSULATION (Think: Medicine Capsule / Locked Safe) ---
// Keep data + methods together, and lock sensitive fields with "#" so
// outside code can't accidentally mess them up.

// class BankAccount {
//   #balance = 0; // Private field (hidden from outside)
//
//   deposit(amount) {
//     if (amount > 0) this.#balance += amount;
//   }
//
//   getBalance() {
//     return this.#balance;
//   }
// }
//
// const acc = new BankAccount();
// acc.deposit(500);
// console.log(acc.getBalance()); // 500
// // acc.#balance = 999999;      // Error! Cannot touch private field directly.


// --- 2. INHERITANCE (Think: Parent -> Child) ---
// A child class reuses properties and methods from a parent class.

// class Animal {
//   eat() {
//     console.log("Eating...");
//   }
// }
//
// class Dog extends Animal {
//   bark() {
//     console.log("Woof!");
//   }
// }
//
// const dog = new Dog();
// dog.eat();  // Borrowed from Animal (no need to rewrite it!)
// dog.bark(); // Dog's own method


// --- 3. POLYMORPHISM (Think: One Button, Different Results) ---
// Different classes share the SAME method name, but each does it its own way.

// class Dog {
//   speak() {
//     console.log("Woof!");
//   }
// }
//
// class Cat {
//   speak() {
//     console.log("Meow!");
//   }
// }
//
// const pets = [new Dog(), new Cat()];
// pets.forEach(pet => pet.speak());
// Output:
// Woof!
// Meow!  (Same "speak()" call, different behavior depending on the object!)


// --- 4. ABSTRACTION (Think: Driving a Car) ---
// Show only the simple button to the user; hide the messy internal steps.

// class Car {
//   #checkBattery() { console.log("Battery OK"); }    // Hidden step
//   #igniteFuel()   { console.log("Fuel ignited"); }  // Hidden step
//
//   start() {
//     this.#checkBattery();
//     this.#igniteFuel();
//     console.log("Car is running!");
//   }
// }
//
// const myCar = new Car();
// myCar.start(); // User only calls start() — no need to know engine details!


// 9. CLASSES (Think: Cleaner Syntax for Constructors + Prototypes)
// class User {
//   constructor(name) {
//     this.name = name;
//   }
//
//   greet() {
//     console.log("Hello", this.name);
//   }
// }

// const user = new User("Rahul");
// user.greet(); // Hello Rahul

// - Under the hood, classes do the EXACT same thing as Topics 5 & 7.
// - constructor() runs automatically when you use "new".
// - Methods like greet() are automatically placed in User.prototype.
// - Bonus: Code inside a class automatically runs in "strict mode".


// 10. INHERITANCE – EXTENDS & SUPER (Parent & Child Blueprints)
// class User {
//   constructor(name) {
//     this.name = name;
//   }
//   greet() {
//     console.log("Hello", this.name);
//   }
// }

// class Admin extends User {
//   constructor(name, role) {
//     super(name);      // Step 1: Run parent (User) constructor first
//     this.role = role; // Step 2: Add extra Admin-only property
//   }
//
//   greet() {
//     super.greet();    // Optional: call parent's greet() first
//     console.log("Role:", this.role);
//   }
// }

// const admin = new Admin("Rahul", "Manager");
// admin.greet(); // Hello Rahul  ->  Role: Manager

// - "extends" creates a child class that inherits from the parent.
// - "super()" calls the parent constructor.
// - RULE: Always call super() BEFORE using "this" in a child constructor
//   (build the ground floor before adding the second floor).


// 11. STATIC METHODS (Think: Factory Tool, Not Product Feature)
// class User {
//   constructor(email) {
//     this.email = email;
//   }
//
//   // Utility helper that belongs to the User blueprint itself
//   static isValidEmail(email) {
//     return email.includes("@");
//   }
// }

// console.log(User.isValidEmail("rahul@mail.com")); // true (called on Class)
// const u = new User("rahul@mail.com");
// // u.isValidEmail("rahul@mail.com");              // Error! Not on instances.

// - Static methods are great for helper/utility functions related to the class
//   (just like Math.random() or Array.isArray() in built-in JavaScript).
// static lets you call a method directly on the Class without creating an object first (it is NOT for privacy).


// 12. REAL-WORLD MERN APPLICATION (Why You Actually Need This)
// - MongoDB / Express / Node: Every document (user, order, product) is an Object.
// - Mongoose Models use classes & static/instance methods under the hood.
// - REACT STATE RULE (Super Important!):
//   React only re-renders the screen when an object's REFERENCE (link) changes.
//
//   // BAD (Direct mutation -> same link -> React ignores it, screen won't update!):
//   user.name = "Amit";
//   setUser(user);
//
//   // GOOD (Shallow copy -> brand-new link -> React updates the screen!):
//   setUser({ ...user, name: "Amit" });
//
//   // GOOD FOR NESTED OBJECTS (Copy outer + inner object):
//   setUser({
//     ...user,
//     address: { ...user.address, city: "Pune" }
//   });

// DAY 6 – ARRAYS, OBJECTS, REFERENCES & MUTATION (SIMPLE & COMPLETE NOTES)

// 1. ARRAYS AND OBJECTS
// - Array  [] = An ordered checklist where POSITION matters.
// - Object {} = A labeled contact card where KEY NAMES matter.

// const items = ["Laptop", "Mouse"];            // Access by index: items[0]
// const user = { name: "Altaf", age: 30 };      // Access by key:   user.name


// 2. PRIMITIVE vs REFERENCE TYPES
// PRIMITIVES (String, Number, Boolean, Null, Undefined, BigInt, Symbol):
// - Copied by VALUE (like photocopying a ₹500 note — totally separate copies).

// let x = 10;
// let y = x;
// y = 20;
// console.log(x); // 10 (untouched!)

// REFERENCES (Objects, Arrays, Functions):
// - Copied by REFERENCE/LINK (like sharing a Google Doc link — same data!).

// let a = [1, 2];
// let b = a;
// b.push(3);
// console.log(a); // [1, 2, 3] (changed too because both share the same link!)


// 3. MUTATION vs REASSIGNMENT
// - Mutation     = Opening the existing box and changing what is inside it.
// - Reassignment = Pointing the variable to a brand-new box.

// let nums = [1, 2];
// nums.push(3);    // Mutation (modifies the original array in memory)
// nums = [1, 2, 3]; // Reassignment (creates a brand-new array)

// MUTATING METHODS (Avoid directly on React state):
// - push(), pop(), shift(), unshift(), splice()
// - [SNEAKY TRAP!] sort() and reverse() ALSO mutate the original array!

// SAFE / NON-MUTATING ALTERNATIVES (Use in React):
// - Add:     [...arr, newItem]
// - Remove:  arr.filter(...)
// - Update:  arr.map(...)
// - Cut:     arr.slice(...)
// - Sort:    arr.toSorted()  or  [...arr].sort()
// - Reverse: arr.toReversed() or [...arr].reverse()


// 4. SHALLOW COPY (Think: Photocopying Only the Front Page of a Folder)
// - Spread operator (...) creates a brand-new outer object or array.
// - Top-level values are copied safely.
// - Nested objects/arrays inside are STILL shared links!

// const original = { name: "Altaf", address: { city: "Mumbai" } };
// const shallow = { ...original };

// shallow.name = "Rahul";        // Safe: top-level property is separate
// shallow.address.city = "Pune"; // Danger: nested object is still shared!
// console.log(original.address.city); // "Pune" (accidentally mutated!)


// 5. DEEP COPY (Think: Photocopying the Entire Folder & Every Page Inside)
// - Copies the outer object AND every nested object/array inside it.
// - structuredClone() creates a 100% independent copy for standard data types
//   (objects, arrays, dates, etc. — note: does not copy functions).

// const deep = structuredClone(original);
// deep.address.city = "Delhi";
// console.log(original.address.city); // Still "Mumbai" (completely safe!)


// 6. SPREAD OPERATOR (...) (Think: Pouring Contents Into a New Bag)
// - Copies and combines arrays/objects without mutating the original.

// Updating an object safely:
// const user = { name: "Altaf", age: 30 };
// const updatedUser = { ...user, age: 31 }; // Copies all keys, overwrites age
// console.log(user.age);                    // Still 30!

// Combining arrays safely:
// const arr1 = [1, 2];
// const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4] (arr1 is still [1, 2])


// 7. DESTRUCTURING (Think: Unpacking a Suitcase)
// - Quickly pull values out of objects or arrays into variables.

// Object destructuring (matches by key name):
// const person = { name: "Altaf", age: 30 };
// const { name, age } = person; // name = "Altaf", age = 30

// Array destructuring (matches by position):
// const colors = ["red", "blue"];
// const [first, second] = colors; // first = "red", second = "blue"

// [BONUS - SUPER USEFUL IN MERN] Rest Operator (...rest) to remove a key safely:
// Example: Hiding a user's password before sending data from Express/Node.
// const account = { name: "Altaf", password: "secret", age: 30 };
// const { password, ...safeUser } = account;
// console.log(safeUser); // { name: "Altaf", age: 30 } (original untouched!)


// 8. OBJECTS IN FUNCTIONS (Think: Lending Someone Your Car Keys)
// - Passing an object to a function gives it a copy of the LINK to your object.
// - If the function modifies that object directly, your original gets changed!

// BAD (Mutates the original object outside the function):
// function increaseAgeBad(u) {
//   u.age = 31; // Directly scratches the original!
// }

// GOOD (Returns a new copy, leaves original untouched):
// function increaseAgeGood(u) {
//   return { ...u, age: 31 };
// }


// 9. IMMUTABLE ARRAY METHODS (Always Return a Brand-New Array)
// const numbers = [1, 2, 3, 4];

// map()    -> Transforms every item (returns new array of SAME length)
// const doubled = numbers.map(n => n * 2);      // [2, 4, 6, 8]

// filter() -> Keeps items that pass a condition (returns new filtered array)
// const evens = numbers.filter(n => n % 2 === 0); // [2, 4]

// slice()  -> Copies a portion without modifying original (unlike splice!)
// const firstTwo = numbers.slice(0, 2);         // [1, 2]

// console.log(numbers); // Still [1, 2, 3, 4] (never mutated!)


// 10. STRUCTURAL SHARING (Think: Only Replace the Broken Brick)
// - Create NEW objects ONLY for the items that actually changed.
// - Reuse untouched objects as-is to save memory and keep React fast.
// - Safe as long as you never mutate those reused objects.

// Example: Updating only Laptop in a cart
// const updatedCart = cart.map(item =>
//   item.id === 1 ? { ...item, qty: 3 } : item
// );
// -> New outer array created.
// -> New Laptop object created (changed).
// -> Original Mouse object reused (unchanged).


// 11. REAL MERN / REACT CHEAT SHEET (The 3 Patterns Used Everywhere)
// Used for React state, shopping carts, user lists, and MongoDB documents:

// 1. ADD an item (Spread):
// const added = [...cart, { id: 3, name: "Keyboard", price: 2000, qty: 1 }];

// 2. REMOVE an item (Filter):
// const removed = cart.filter(item => item.id !== 2);

// 3. UPDATE an item (Map + Spread -> Structural Sharing):
// const updated = cart.map(item =>
//   item.id === 1 ? { ...item, qty: 3 } : item
// );


// 12. IMPORTANT RULES & TODAY'S BIGGEST LEARNING
// RULE 1: Avoid accidental mutation.
// RULE 2: Spread (...) is a SHALLOW copy, NOT a deep copy.
// RULE 3: map() makes a new array, NOT new objects automatically.
// RULE 4: filter() never modifies the original array.
// RULE 5: Never mutate nested shared objects accidentally.
// RULE 6: Reusing unchanged object references is safe if you never mutate them.

// --- TRAP 1: "New array does NOT mean new objects" ---
// WRONG (map makes a new array, but editing item.qty still mutates original!):
// const bad = cart.map(item => {
//   if (item.id === 1) item.qty = 3; // BUG: mutates original Laptop object!
//   return item;
// });
//
// RIGHT (Spread creates a new object copy for the changed item):
// const good = cart.map(item =>
//   item.id === 1 ? { ...item, qty: 3 } : item
// );

// --- TRAP 2: "New object does NOT mean deep copy" ---
// When updating a NESTED object without structuredClone, spread EVERY level you touch:
// const updatedProfile = {
//   ...user,                                   // New outer user object
//   address: { ...user.address, city: "Pune" } // New inner address object
// };


/*
MERN EXPERIENCED DEVELOPER – DAY 7
    JAVASCRIPT OUTPUT + DEBUGGING

1. JAVASCRIPT EXECUTION ORDER
- Synchronous code executes first.
- Asynchronous callbacks execute later.
- JavaScript uses the Event Loop to manage execution.

Priority:
1. Synchronous code
2. Microtask Queue (Promises .then())
3. Macrotask Queue (setTimeout, setInterval)

Example:

console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");

// Output: A D C B

IMPORTANT:
- setTimeout(0) does not mean immediate execution.
- Microtasks execute before the next macrotask.


2. HOISTING
- Hoisting means declarations are processed before execution.
- var is hoisted and initialized with undefined.
- let and const are hoisted but remain in TDZ
  until initialized.

Example:

console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError
let b = 20;

IMPORTANT:
- undefined = variable exists but has no assigned value.
- ReferenceError = accessing an unavailable variable or accessing let/const before initialization.


3. CLOSURES
- A closure allows an inner function to access variables from its outer lexical scope.
- It continues working even after the outer function ends.
- The inner function retains access to its outer lexical environment.

Example:

function counter() {
    let count = 0;

    return function() {
        count++;
        console.log(count);
    };
}

const first = counter();

first(); // 1
first(); // 2
first(); // 3

IMPORTANT:
- Calling counter() creates a new count variable.
- Calling first() reuses the same count.
- Each counter() invocation has an independent closure.
- Closures can preserve and modify variables.


4. LEXICAL SCOPE
- Lexical scope means variable accessibility depends on where a function is written, not where it is called.

Example:

let x = 10;

function outer() {
    let x = 20;

    function inner() {
        console.log(x);
    }

    return inner;
}

const result = outer();
result(); // 20

IMPORTANT:
JavaScript searches:
1. Own scope
2. Enclosing scope
3. Global scope

This is called the Scope Chain.
Closure and lexical scope work together.


5. DEBUGGING RETURN STATEMENTS
- A function without an explicit return returns undefined.
- Arrow functions with {} require an explicit return to return a value.
- Arrow functions without {} have implicit return.

Example:

function getUsers() {
    users.filter(user => user.age >= 25);
}

// Returns undefined because the result isn't returned.

Correct:

function getUsers() {
    return users.filter(user => user.age >= 25);
}


6. MAP() VS FILTER()
FILTER():
- Selects elements based on a condition.
- Returns a new array containing matching elements.

const adults = users.filter(user => user.age >= 25);

MAP():
- Transforms every element.
- Returns a new array of transformed values.

const names = users.map(user => user.name);

REMEMBER:
filter() = Which elements should remain?
map()    = What should each element become?


7. INTERVIEW DEBUGGING APPROACH
Whenever you receive unfamiliar code:

1. Identify synchronous and asynchronous operations.
2. Track variable declarations and assignments.
3. Check scope and the scope chain.
4. Identify closures and references.
5. Check missing return statements.
6. Understand the methods being used.
7. Predict output before executing the code.

KEY TAKEAWAYS

- Microtasks execute before macrotasks.
- var is initialized with undefined during hoisting.
- let and const have a Temporal Dead Zone.
- Closures preserve access to outer variables.
- Lexical scope determines variable accessibility.
- Functions without return produce undefined.
- filter() selects; map() transforms.
- Debugging requires understanding WHY, not guessing WHAT the output will be.

*/


/*
       MERN EXPERIENCED DEVELOPER – DAY 8
          DOM, EVENTS & EVENT DELEGATION

1. DOM (DOCUMENT OBJECT MODEL)
- DOM represents HTML as a tree of objects.
- Browser creates the DOM from HTML.
- JavaScript uses DOM to access and modify HTML.
- DOM is a browser API, not a JavaScript language feature.

HTML:
<body>
    <div id="parent">
        <h1>Hello</h1>
        <button>Click</button>
    </div>
</body>

DOM TREE:
Document
  └── HTML
       └── BODY
            └── DIV
                 ├── H1
                 └── BUTTON


2. SELECTING ELEMENTS

document.getElementById("heading");
// Selects element by ID.

document.querySelector(".box");
// Returns first matching CSS selector.

document.querySelectorAll(".box");
// Returns all matching elements in a static NodeList.

document.getElementsByClassName("box");
// Returns a live HTMLCollection.

document.getElementsByTagName("p");
// Returns a live HTMLCollection.

IMPORTANT:
- querySelector() = First matching element.
- querySelectorAll() = All matching elements.
- NodeList and HTMLCollection are different.


3. CHANGING CONTENT AND STYLES

element.textContent = "Hello";
// Changes text content.

element.innerHTML = "<span>Hello</span>";
// Changes HTML content.

element.innerText = "Hello";
// Changes rendered text.

element.style.color = "red";
// Changes inline CSS.

element.classList.add("active");
// Adds class.

element.classList.remove("active");
// Removes class.

element.classList.toggle("active");
// Adds or removes class.

element.classList.contains("active");
// Checks whether class exists.

IMPORTANT:
- textContent treats content as text.
- innerHTML parses HTML.
- Never insert untrusted user input directly using innerHTML.It can introduce XSS vulnerabilities.


4. DOM MANIPULATION

const div = document.createElement("div");
// Creates a new element.

div.textContent = "Hello";
// Adds text.

document.body.appendChild(div);
// Adds element to DOM.

parent.insertBefore(div, heading);
// Inserts before another element.

div.remove();
// Removes element.

oldElement.replaceWith(newElement);
// Replaces an element.

IMPORTANT:
DOM manipulation means creating, modifying,inserting and removing HTML elements.


5. DOM TRAVERSAL

element.parentElement;
// Gets parent element.

element.children;
// Gets child elements (HTMLCollection).

element.firstElementChild;
// Gets first child element.

element.lastElementChild;
// Gets last child element.

element.nextElementSibling;
// Gets next sibling element.

element.previousElementSibling;
// Gets previous sibling element.

element.closest(".container");
// Finds nearest matching ancestor, including itself.


6. EVENTS

An event is an action detected by the browser.

Examples:
- click
- input
- change
- submit
- keydown
- mouseover
- DOMContentLoaded

Events allow JavaScript to respond to user actions.


7. EVENT LISTENERS

const button = document.querySelector("#btn");

button.addEventListener("click", function() {
    console.log("Clicked");
});

// addEventListener() attaches an event handler.
// Multiple listeners can be attached to an element.
// Prefer it over inline HTML event handlers.


// Removing event listener:

function handleClick() {
    console.log("Clicked");
}

button.addEventListener("click", handleClick);
button.removeEventListener("click", handleClick);

// Same function reference is required for removal.


8. EVENT OBJECT
---------------

button.addEventListener("click", function(event) {

    console.log(event);
    // Complete event information.

    console.log(event.type);
    // Event type: click.

    console.log(event.target);
    // Actual element where event originated.

    console.log(event.currentTarget);
    // Element whose listener is currently executing.

});

IMPORTANT:
target = Actual event origin.
currentTarget = Element handling the event.


9. EVENT BUBBLING

- Event travels from target towards ancestors.
- Default behaviour for most commonly used events.

HTML:
<div id="parent">
    <button id="child">Click</button>
</div>

parent.addEventListener("click", () => {
    console.log("Parent");
});

child.addEventListener("click", () => {
    console.log("Child");
});

// Clicking child:

// OUTPUT:
// Child
// Parent

FLOW:
Child → Parent → Body → HTML → Document

10. EVENT CAPTURING

- Event travels from outer ancestors towards target.
- Enabled using the third addEventListener argument: true.

parent.addEventListener("click", () => {
    console.log("Parent");
}, true);

// Capturing: Parent → Child
// Bubbling: Child → Parent


11. EVENT PROPAGATION

Event propagation describes how events travel through the DOM during capturing, target and bubbling phases.

event.preventDefault();
// Prevents default browser behaviour.
// Example: Prevent form submission or link navigation.

event.stopPropagation();
// Stops further propagation to ancestors.
// Does not stop the current callback from executing.

event.stopImmediatePropagation();
// Also prevents other listeners on the same element
// from executing after it is called.

IMPORTANT:
preventDefault() and stopPropagation() are different.


12. EVENT DELEGATION

- Instead of attaching listeners to every child,
  attach one listener to their common parent.
- Uses event bubbling.
- Useful for dynamically added elements.

WITHOUT DELEGATION:

buttons.forEach(button => {
    button.addEventListener("click", () => {
        console.log("Clicked");
    });
});

WITH DELEGATION:

const parent = document.querySelector("#parent");

parent.addEventListener("click", (event) => {

    if (event.target.closest(".btn")) {
        console.log("Button clicked");
    }

});

BENEFITS:
- Fewer event listeners.
- Centralized event handling.
- Handles dynamically added children.
- Useful for lists, tables and e-commerce products.


13. matches() VS closest()

event.target.matches(".btn");
// Checks whether the element itself matches .btn.

event.target.closest(".btn");
// Finds nearest matching ancestor, including itself.

IMPORTANT:
Use closest() when nested elements are involved.

Example:

<button class="btn">
    <span>Click</span>
</button>

// Clicking span:
// target = span.

// matches(".btn") = false.
// closest(".btn") = button.


14. DYNAMIC ELEMENTS

const list = document.querySelector("#list");

list.addEventListener("click", (event) => {

    if (event.target.matches("li")) {
        console.log(event.target.textContent);
    }

});

// Dynamically adding another li will still work.
// Why?
// Its click bubbles up to the existing parent listener.

IMPORTANT:
Direct listeners attached to replaced DOM elements can be lost when innerHTML replaces those elements.
// Delegated listener on the unchanged parent survives.


15. THIS IN EVENT LISTENERS

// Normal function:

button.addEventListener("click", function() {
    console.log(this);
});

// this refers to the element on which the listener
// is registered.

// Arrow function:

button.addEventListener("click", () => {
    console.log(this);
});

// Arrow function has no own this.
// It inherits this from its lexical scope.

// Alternative:
button.addEventListener("click", (event) => {
    console.log(event.currentTarget);
});


16. DOMCONTENTLOADED

document.addEventListener("DOMContentLoaded", () => {
    console.log("HTML completely parsed");
});

// Fires after HTML parsing and DOM construction.
// Does not wait for all images and other resources.

IMPORTANT:
Useful when JavaScript needs to access HTML elements
after the DOM has been constructed.


17. PRACTICAL DEBUGGING LESSONS

// ERROR 1:
products.addEventListener("click", handler);
// ReferenceError if products is not declared.

// FIX:
const products = document.querySelector("#products");

// ERROR 2:
if (event.target.classList.contains("add")) {
    console.log("Added");
}

// Clicking a nested span will not satisfy this condition.

// FIX:
if (event.target.closest(".add")) {
    console.log("Added");
}

// ERROR 3:
// stopPropagation() does not terminate the current
// event callback. Remaining statements still execute.


                  INTERVIEW QUICK REVISION

1. What is DOM?
   Browser representation of HTML as objects.

2. What is event bubbling?
   Event travels from child to parent.

3. What is event capturing?
   Event travels from parent to child.

4. What is event delegation?
   One parent listener handles child events.

5. Why does event delegation work?
   Because of event bubbling.

6. target vs currentTarget?
   Origin element vs listener element.

7. matches() vs closest()?
   Checks itself vs finds nearest matching ancestor.

8. preventDefault() vs stopPropagation()?
   Stops default behaviour vs stops propagation.

9. Does stopPropagation() stop current callback?
   No.

10. Why use closest()?
    To handle clicks on nested elements.

11. Why use addEventListener()?
    Flexible event handling without inline handlers.

12. What is DOMContentLoaded?
    Event fired after HTML parsing and DOM construction.

KEY TAKEAWAYS

- DOM connects JavaScript with HTML.
- Events allow interaction with web pages.
- Bubbling travels upward.
- Capturing travels downward.
- Delegation uses bubbling.
- target identifies the event origin.
- currentTarget identifies the listener element.
- closest() handles nested elements.
- stopPropagation() stops further propagation.
- Arrow functions inherit this.
- DOMContentLoaded helps safely access parsed HTML.

*/

// DAY 9 – ES6+, JAVASCRIPT MODULES & ERROR HANDLING

// PART 1: ES6+ FEATURES


// 1. ES6 INTRODUCTION

// ES6 (ECMAScript 2015) introduced modern JavaScript features.
// WHY: Cleaner, shorter, reusable and easier-to-maintain code.

// Important features:
// let, const, arrow functions, destructuring, spread,
// rest, template literals, default parameters, modules,
// promises, classes, optional chaining, etc.

// 2. ARRAY DESTRUCTURING

// WHAT: Extract array values into variables by position.
// WHY: Avoid accessing elements individually.

const colors = ["red", "green", "blue"];

const [first, second, third] = colors;

// first = red, second = green, third = blue

// SKIP VALUES:
const [a, , c] = colors;

// DEFAULT VALUE:
const [x, y, z, w = "black"] = colors;

// REST:
const [one, ...remaining] = colors;

// SWAP VARIABLES:
let p = 10, q = 20;
[p, q] = [q, p];

// IMPORTANT: Array destructuring is position-based.

// 3. OBJECT DESTRUCTURING

// WHAT: Extract object properties into variables.
// WHY: Avoid repeatedly accessing object properties.

const user = {
  name: "Altaf",
  age: 30,
  city: "Mumbai"
};

const { name, age } = user;

// RENAME VARIABLE:
const { name: username } = user;

// Does not rename the original object property.

// DEFAULT VALUE:
const { country = "India" } = user;

// NESTED DESTRUCTURING:
const person = {
  address: {
    city: "Mumbai"
  }
};

const { address: { city } } = person;

// REST:
const { name: userName, ...otherDetails } = user;

// FUNCTION PARAMETER DESTRUCTURING:
function displayUser({ name, age }) {
  console.log(name, age);
}

displayUser(user);

// IMPORTANT:
// Object destructuring is property-name-based.
// Defaults apply when value is undefined, not null.

// 4. DESTRUCTURING IMPORTANT TRAPS

// Default values apply only to undefined.

const { a: value1 = 10 } = { a: undefined }; // 10
const { a: value2 = 10 } = { a: null };      // null
const { a: value3 = 10 } = { a: 0 };         // 0
const { a: value4 = 10 } = { a: false };     // false

// Destructuring null or undefined directly throws an error.

const { name: n } = undefined; // TypeError

// DEFAULT FUNCTION PARAMETERS:
function greet(name = "Guest") {
  console.log(name);
}

greet();          // Guest
greet(undefined); // Guest
greet(null);      // null

// Assignment destructuring requires parentheses:
let firstName, lastName;
({ firstName, lastName } = {
  firstName: "A",
  lastName: "B"
});

// 5. SPREAD OPERATOR (...)

// WHAT: Expands an iterable or object's properties.
// WHY: Copy, merge and pass values easily.

// ARRAY COPY:
const original = [1, 2, 3];
const copied = [...original];

// ARRAY MERGE:
const merged = [...original, 4, 5];

// OBJECT COPY:
const userCopy = { ...user };

// OBJECT MERGE:
const updatedUser = { ...user, age: 31 };

// Later properties overwrite earlier properties.

// FUNCTION ARGUMENTS:
function add(a, b) {
  return a + b;
}

const numbers = [10, 20];
add(...numbers);

// SHALLOW COPY:
// Top-level values are copied.
// Nested objects still share references.

const originalUser = {
  name: "Altaf",
  address: { city: "Mumbai" }
};

const copiedUser = { ...originalUser };

copiedUser.name = "Ali";
// originalUser.name remains "Altaf".

copiedUser.address.city = "Delhi";
// originalUser.address.city also becomes "Delhi".

// IMPORTANT:
// Spread does not create a deep copy.

// 6. REST OPERATOR (...)

// WHAT: Collects multiple values into an array or object.
// WHY: Handle remaining values easily.

// ARRAY REST:
const [firstValue, ...restValues] = [10, 20, 30];

// restValues = [20, 30]

// OBJECT REST:
const { age: userAge, ...restUser } = user;

// FUNCTION REST:
function total(...values) {
  return values.reduce((sum, value) => sum + value, 0);
}

total(10, 20, 30); // 60

// IMPORTANT:
// Rest must be the last parameter.
// Spread expands; rest collects.

// 7. TEMPLATE LITERALS

// WHAT: Strings written using backticks.
// WHY: Easy interpolation and multiline strings.

const userName = "Altaf";
const message = `Hello ${userName}`;

// EXPRESSIONS:
const result = `Total: ${10 + 20}`;

// MULTILINE:
const details = `
Name: ${userName}
Age: 30
`;

// CONDITIONAL:
const status = `Status: ${true ? "Active" : "Inactive"}`;

// IMPORTANT:
// Use ${} to insert variables or expressions.

// 8. DEFAULT PARAMETERS

// WHAT: Provide default values to function parameters.
// WHY: Avoid undefined when arguments are missing.

function welcome(name = "Guest") {
  return `Welcome ${name}`;
}

welcome();          // Welcome Guest
welcome("Altaf");   // Welcome Altaf
welcome(undefined); // Welcome Guest
welcome(null);      // Welcome null

// Defaults also support expressions and functions.
// Parameters are evaluated from left to right.

// || VS DEFAULT PARAMETERS:
// || replaces all falsy values.
// Default parameters apply only to undefined.

// 9. OPTIONAL CHAINING (?.)

// WHAT: Safely access nested properties.
// WHY: Prevent errors when a value is null or undefined.

const customer = {
  address: {
    city: "Mumbai"
  }
};

customer.address?.city;  // Mumbai
customer.contact?.phone; // undefined

// ALSO WORKS WITH ARRAYS AND FUNCTION CALLS.

// IMPORTANT:
// Checks only null and undefined.
// Does not check all falsy values.

// 10. NULLISH COALESCING (??)

// WHAT: Provides fallback only for null or undefined.

const count = 0;

count || 10; // 10
count ?? 10; // 0

// || checks all falsy values:
// false, 0, "", null, undefined, NaN.

// ?? checks only null and undefined.

// COMBINATION:
const cityName = customer.address?.city ?? "Unknown";

// IMPORTANT:
// Cannot directly mix ?? with || or && without parentheses.

// 11. ENHANCED OBJECT LITERALS

// PROPERTY SHORTHAND:
const name = "Altaf";
const age = 30;

const personData = { name, age };

// Same as:
// { name: name, age: age }

// METHOD SHORTHAND:
const employee = {
  greet() {
    return "Hello";
  }
};

// COMPUTED PROPERTY:
const key = "email";

const details = {
  [key]: "test@gmail.com"
};

// Creates property dynamically:
// { email: "test@gmail.com" }

// PART 2: JAVASCRIPT MODULES

// 12. MODULES INTRODUCTION

// WHAT: Divide code into separate reusable files.
// WHY:
// 1. Code organization.
// 2. Reusability.
// 3. Maintainability.
// 4. Avoid global variable pollution.

// 13. COMMONJS

// Traditionally used in Node.js.

// EXPORT:
module.exports = {
  add,
  subtract
};

// IMPORT:
const math = require("./math");

// OR:
const { add } = require("./math");

// IMPORTANT:
// require() is traditionally synchronous.
// module.exports exports values from a module.

// 14. ES MODULES (ESM)

// Modern JavaScript module system.
// Commonly used in React and supported by Node.js.

// NAMED EXPORT:
export const add = (a, b) => a + b;

// NAMED IMPORT:
import { add } from "./math.js";

// DEFAULT EXPORT:
export default function multiply(a, b) {
  return a * b;
}

// DEFAULT IMPORT:
import multiply from "./math.js";

// IMPORTANT:
// Named export requires {} and matching exported name.
// Default export does not require {}.
// Only one default export per module.
// Multiple named exports are allowed.

// 15. COMMONJS VS ES MODULES

// COMMONJS:
// require()
// module.exports
// Traditionally synchronous loading.
// Common in Node.js.

// ES MODULES:
// import
// export
// Static imports are resolved before module execution.
// Dynamic import() returns a Promise.
// Common in modern JavaScript and React.

// Node.js can support both systems.

// package.json:
// "type": "module"
// Makes .js files use ESM in that package scope.

// 16. STATIC VS DYNAMIC IMPORT

// STATIC IMPORT:
import { add } from "./math.js";

// Must be at module top level.
// Resolved before module execution.

// DYNAMIC IMPORT:
const module = await import("./math.js");

// Returns a Promise.
// Can be used conditionally or inside functions.
// Useful for lazy loading.

// REACT LAZY LOADING:
const Page = React.lazy(() => import("./Page"));

// 17. MODULE SCOPE

// Variables inside a module are scoped to that module.
// They are not automatically global.
// Export values when other files need them.

// 18. CIRCULAR DEPENDENCIES

// File A imports B.
// File B imports A.

// WHY PROBLEMATIC:
// A module may access another module before initialization.
// Can lead to incomplete exports or initialization errors.

// SOLUTION:
// Avoid unnecessary circular dependencies.
// Move shared logic into a separate module.

// PART 3: ERROR HANDLING


// 19. TYPES OF ERRORS

// SyntaxError:
// Invalid JavaScript syntax.

// ReferenceError:
// Accessing a variable that is not available.

// TypeError:
// Performing an invalid operation on a value.

// RangeError:
// Value outside the allowed range.

// URIError:
// Incorrect URI handling.

// Custom Error:
// Application-specific error.


// 20. TRY, CATCH AND FINALLY

try {
  throw new Error("Something went wrong");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Finished");
}

// try:
// Contains code that may produce an error.

// catch:
// Handles the thrown error.

// finally:
// Executes whether an error occurs or not.

// 21. THROW VS RETURN

// return:
// Exits the current function normally.

// throw:
// Raises an exception.
// Stops the current execution path.
// Transfers control to the nearest matching catch.

// Example:
function checkAge(age) {
  if (age < 18) {
    throw new Error("Not allowed");
  }

  return "Allowed";
}


// 22. CUSTOM ERROR CLASSES

class LoginError extends Error {
  constructor(message) {
    super(message);
    this.name = "LoginError";
  }
}

throw new LoginError("Invalid credentials");

// WHY:
// Create meaningful application-specific errors.
// Helps identify different error types.

// 23. ERROR PROPAGATION

function first() {
  second();
}

function second() {
  throw new Error("Failed");
}

try {
  first();
} catch (error) {
  console.log(error.message);
}

// Error travels up the call stack.
// Nearest matching catch handles it.
// Without a handler, it becomes an uncaught error.

// 24. SYNCHRONOUS VS ASYNCHRONOUS ERRORS

// SYNCHRONOUS:
try {
  throw new Error("Failed");
} catch (error) {
  console.log(error.message);
}

// ASYNCHRONOUS:
try {
  setTimeout(() => {
    throw new Error("Failed");
  }, 1000);
} catch (error) {
  console.log(error.message);
}

// Outer catch cannot catch the later callback error.

// CORRECT:
setTimeout(() => {
  try {
    throw new Error("Failed");
  } catch (error) {
    console.log(error.message);
  }
}, 1000);

// Handle the error inside the asynchronous callback.

// 25. PROMISE ERROR HANDLING

fetch("/api/users")
  .then(response => response.json())
  .catch(error => {
    console.log(error.message);
    return [];
  })
  .finally(() => {
    console.log("Request finished");
  });

// then(): Handles fulfilled Promise.
// catch(): Handles rejected Promise.
// finally(): Runs after settlement.

// IMPORTANT:
// Returning a normal value from catch() recovers the chain.
// The next then() receives that returned value.

// 26. ASYNC/AWAIT ERROR HANDLING

async function getUsers() {
  try {
    const response = await fetch("/api/users");
    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error.message);
  }
}

// await pauses the async function until Promise settles.
// Rejected Promise behaves like a thrown error.
// try-catch handles the rejection.

// IMPORTANT:
// fetch() does not reject automatically for HTTP errors
// such as 404 or 500.
// Check response.ok when necessary.

// PART 4: NODE.JS / EXPRESS ERROR HANDLING

// 27. EXPRESS ERROR HANDLING

// CONTROLLER:

app.get("/users", async (req, res, next) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// next(error):
// Passes the error to Express error middleware.
// Prevents the controller from needing to handle every error response itself.

// 28. CENTRALIZED ERROR MIDDLEWARE

app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message
  });
});

// FOUR ARGUMENTS:
// err  = Error object.
// req  = Request.
// res  = Response.
// next = Pass control to next middleware.

// IMPORTANT:
// Error middleware must have all four arguments.
// Register it after routes.

// FLOW:
// Request
//    ↓
// Controller
//    ↓
// Error occurs
//    ↓
// next(error)
//    ↓
// Error middleware
//    ↓
// HTTP error response

// 29. WHY CENTRALIZED ERROR HANDLING?

// 1. Avoid repeated error-handling code.
// 2. Keep controllers clean.
// 3. Maintain consistent error responses.
// 4. Handle errors from one central location.
// 5. Easier debugging and maintenance.

// IMPORTANT:
// Use appropriate HTTP status codes.
// Do not expose sensitive internal error details.

// Express 4:
// Async route errors commonly need explicit next(error) or an async error-handling wrapper.

// Express 5:
// Automatically forwards rejected Promises from async route handlers to error middleware.

// DAY 9 – INTERVIEW QUICK REVISION

// 1. Array destructuring is position-based.
// 2. Object destructuring is property-name-based.
// 3. Renaming in destructuring changes the local variable.
// 4. Defaults apply to undefined, not null.
// 5. Spread expands values; rest collects values.
// 6. Spread creates shallow copies, not deep copies.
// 7. Template literals use backticks and ${}.
// 8. Default parameters apply to missing/undefined arguments.
// 9. ?. checks null and undefined.
// 10. ?? provides fallback only for null/undefined.
// 11. CommonJS uses require/module.exports.
// 12. ESM uses import/export.
// 13. Named imports use {}; default imports do not.
// 14. Only one default export is allowed per module.
// 15. Dynamic import() returns a Promise.
// 16. Module variables are not automatically global.
// 17. throw raises an exception; return exits normally.
// 18. finally executes during normal or exceptional flow.
// 19. Outer try-catch cannot catch later setTimeout errors.
// 20. Promise catch() can recover the Promise chain.
// 21. await rejection can be handled using try-catch.
// 22. Express next(error) forwards errors.
// 23. Express error middleware uses (err, req, res, next).
// 24. Centralized error handling avoids repetition.

/*

DAY 10 – REACT ARCHITECTURE & COMPONENT LIFECYCLE

1. COMPONENT-BASED ARCHITECTURE

// WHAT?
// React divides UI into small, reusable components.

// WHY?
// - Reusability: Use components multiple times.
// - Maintainability: Easier to modify individual components.
// - Scalability: Easier to manage large applications.
// - Readability: Smaller, organized code.

// EXAMPLE:

function App() {
  return (
    <>
      <Navbar />
      <ProductList />
      <Footer />
    </>
  );
}

function Navbar() {
  return <h2>My Store</h2>;
}

function ProductList() {
  return <h2>Products</h2>;
}

function Footer() {
  return <h2>Footer</h2>;
}

// HIERARCHY:
//
//       App
//        |
//   -------------
//   |     |     |
// Navbar Product Footer
//         List
//
// Parent components compose child components. Each component can maintain its own state.

// 2. HOW REACT ARCHITECTURE WORKS

// User Interaction
//       |
//       v
// State / Props / Context Change
//       |
//       v
// React schedules rendering
//       |
//       v
// Component renders (calculates UI)
//       |
//       v
// Reconciliation (determines required changes)
//       |
//       v
// Commit (applies necessary DOM changes)
//       |
//       v
// Browser displays updated UI

// IMPORTANT:
// Components describe what UI should look like. React manages rendering and DOM updates.
// Reconciliation determines what needs updating.

// 3. FUNCTIONAL VS CLASS COMPONENTS

// FUNCTIONAL COMPONENT:
// - Defined using JavaScript functions.
// - Uses Hooks for state and effect management.
// - Preferred approach in modern React.

import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}

// CLASS COMPONENT:
// - Defined using ES6 classes.
// - Extends React.Component.
// - Uses this.state and this.setState().
// - Uses lifecycle methods.

class Counter extends React.Component {
  state = { count: 0 };

  render() {
    return (
      <button
        onClick={() =>
          this.setState({ count: this.state.count + 1 })
        }
      >
        {this.state.count}
      </button>
    );
  }
}

// DIFFERENCES:
//
// Functional          Class
// ------------------------------------------------
// Function             ES6 class
// Hooks                Lifecycle methods
// useState()           this.state
// State setter         this.setState()
// No this required     Uses this
//
// IMPORTANT:
// Hooks cannot be called inside class components. Functional components are preferred in modern React.

// 4. COMPONENT LIFECYCLE

// Every component goes through three main phases:

// 1. MOUNTING
//    Component is created and inserted into the DOM.

// 2. UPDATING
//    Component re-renders due to relevant state,props or Context changes.

// 3. UNMOUNTING
//    Component is removed from the DOM.

// FLOW:
// Mounting → Updating → Updating → Unmounting

// 5. CLASS COMPONENT LIFECYCLE METHODS

// MOUNTING:
// componentDidMount() runs after initial mounting.

// Common use:
// - Initial API requests.
// - Starting timers.
// - Setting up subscriptions.

class User extends React.Component {

  componentDidMount() {
    console.log("Component Mounted");
  }

  componentDidUpdate() {
    console.log("Component Updated");
  }

  componentWillUnmount() {
    console.log("Component Unmounted");
  }

  render() {
    return <h1>User Profile</h1>;
  }
}

// componentDidMount():
// Runs after initial mounting only.

// componentDidUpdate():
// Runs after subsequent updates, not initial mounting.

// componentWillUnmount():
// Runs before the component is removed.

// IMPORTANT:
// Calling setState() unconditionally inside
// componentDidUpdate() can cause an infinite loop.


// 6. FUNCTIONAL COMPONENT LIFECYCLE USING useEffect()

// useEffect() handles side effects and their cleanup.

// A. MOUNTING:

useEffect(() => {
  console.log("Mounted");
}, []);

// Empty dependency array:
// Effect runs after initial mount.
// Cleanup runs when component unmounts.


// B. UPDATING:

useEffect(() => {
  console.log("Count changed");
}, [count]);

// Runs after initial mount.
// Runs again when count changes.


// C. EVERY COMMITTED RENDER:

useEffect(() => {
  console.log("Rendered");
});

// No dependency array:
// Runs after every committed render.


// D. UNMOUNTING:

useEffect(() => {
  return () => {
    console.log("Component Unmounted");
  };
}, []);

// Cleanup executes when component unmounts.


// IMPORTANT COMPARISON:
//
// Class Component          Functional Component
// ------------------------------------------------
// componentDidMount()      useEffect(..., [])
// componentDidUpdate()     Dependency-based useEffect()
// componentWillUnmount()   useEffect() cleanup
//
// These are conceptual equivalents, not exact replacements.
// useEffect is a general mechanism for managing effects.


// 7. CLEANUP FUNCTION

// WHAT?
// Cleanup releases resources created by an effect.

// WHY?
// Prevents memory/resource leaks and unwanted background work.

// EXAMPLE:

useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 1000);

  return () => {
    clearInterval(timer);
    console.log("Timer Cleared");
  };
}, []);

// Cleanup executes:
// 1. Before the effect runs again (if dependencies change).
// 2. When the component unmounts.

// COMMON CLEANUP TASKS:
// - clearInterval() / clearTimeout()
// - Remove event listeners.
// - Cancel subscriptions.
// - Abort ongoing requests when appropriate.


// 8. PARENT-CHILD LIFECYCLE EXECUTION

// During normal mounting:

// 1. Parent renders.
// 2. Child renders.
// 3. Child effect executes.
// 4. Parent effect executes.

// EXAMPLE:

function Parent() {
  console.log("Parent Render");

  useEffect(() => {
    console.log("Parent Mounted");
  }, []);

  return <Child />;
}

function Child() {
  console.log("Child Render");

  useEffect(() => {
    console.log("Child Mounted");
  }, []);

  return <h1>Hello</h1>;
}

// EXPECTED OUTPUT (Strict Mode disabled):

// Parent Render
// Child Render
// Child Mounted
// Parent Mounted

// IMPORTANT:
// Rendering happens Parent → Child.
// Passive effect setup happens Child → Parent.

// Do not rely on relative cleanup ordering between different components as an application contract.


// 9. WHAT TRIGGERS A RE-RENDER?

// Main triggers:

// 1. State changes.
// 2. Parent renders.
// 3. Consumed Context value changes.

// EXAMPLE:

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <Child name="React" />
    </>
  );
}

function Child({ name }) {
  console.log("Child Rendered");

  return <h1>{name}</h1>;
}

// When count changes:
// Parent re-renders.
// Child normally re-renders too.

// Even though Child's name prop remains unchanged.

// IMPORTANT:
// A component can re-render without actual DOM changes.


// 10. React.memo()

// WHAT?
// React.memo() memoizes a component based on its props.

// WHY?
// Helps skip unnecessary child renders when props
// remain unchanged.

// EXAMPLE:

const Child = React.memo(function Child({ name }) {
  console.log("Child Rendered");

  return <h1>{name}</h1>;
});

// Parent re-renders:
// - React compares previous and next props.
// - If props are unchanged, Child can skip rendering.
// - If props change, Child normally re-renders.

// IMPORTANT:
// React.memo uses shallow comparison by default.
// Objects and functions are compared by reference.
// Own state and consumed Context changes can still
// trigger a component re-render.

// 11. React.memo vs useMemo vs useCallback

// React.memo():
// Memoizes component rendering based on props.

const MemoChild = React.memo(Child);

// useMemo():
// Memoizes a calculated value.

const result = useMemo(() => {
  return expensiveCalculation(count);
}, [count]);

// useCallback():
// Memoizes a function reference.

const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);

// REMEMBER:
// React.memo     → Component
// useMemo        → Value
// useCallback    → Function

// 12. STATE UPDATES AND AUTOMATIC BATCHING

// WHAT?
// Batching groups multiple state updates to reduce renders.

// React 18+ supports automatic batching in:
// - Event handlers.
// - Promises.
// - setTimeout.
// - Native event handlers.

// EXAMPLE:

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  function handleClick() {
    setCount(1);
    setName("Altaf");
  }

  return (
    <button onClick={handleClick}>
      Update
    </button>
  );
}

// Both updates are generally batched into one render rather than causing separate renders.

// 13. STATE SNAPSHOT VS FUNCTIONAL UPDATES

// PROBLEM:

function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}

// If count starts at 0:
// All three calls use the same state snapshot (0).
// Final result = 1.
//
// SOLUTION:

function handleClick() {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
}

// React processes updater functions in queue order:

// 0 → 1 → 2 → 3

// Final result = 3.

// IMPORTANT:
// setCount(count + 1) uses current state snapshot.
// setCount(prev => prev + 1) uses previous queued state.

// 14. MIXED STATE UPDATE QUEUE

// EXAMPLE:

// Initial count = 0

setCount(count + 5);
setCount(prev => prev + 2);
setCount(prev => prev + 3);

// UPDATE QUEUE:

// First: Replace state with 5.
// Second: 5 + 2 = 7.
// Third: 7 + 3 = 10.

// FINAL COUNT = 10.

// IMPORTANT:
// Value updates replace the queued state.
// Functional updates calculate from previous queued state.

// 15. RENDERING VS RECONCILIATION VS COMMITTING

// RENDERING:
// React calls the component to calculate its next UI.

// RECONCILIATION:
// React compares the previous and next UI representations to determine necessary changes.

// COMMITTING:
// React applies necessary changes to the actual DOM.

// IMPORTANT:
// Rendering does not mean the browser DOM must change.
// React may calculate the same output and commit no DOM changes.

// 16. Object.is() AND STATE COMPARISON

// React uses Object.is() to compare state values when deciding whether an update can be skipped.

// EXAMPLE:

const [count, setCount] = useState(5);

setCount(5);

// Old state = 5
// New state = 5
// Object.is(5, 5) = true.

// React can skip the update.
// React may still call the component before
// determining that it can bail out.

// DIFFERENT VALUE:

setCount(10);

// Object.is(5, 10) = false.
// React schedules an update.

// IMPORTANT:
// Object.is() compares values and object references.
// For objects, two separate objects with identical properties are still different references.

// 17. REACT STRICT MODE

// WHAT?
// StrictMode is a development tool that helps detect potential problems in React applications.

// EXAMPLE:

import { StrictMode } from "react";

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// STRICT MODE HELPS DETECT:
// - Impure rendering.
// - Missing effect cleanup.
// - Deprecated API usage.

// In development, Strict Mode performs extra checks:
// - Calls component render functions an extra time.
// - Runs an extra Effect setup → cleanup → setup cycle.

// EXAMPLE:

useEffect(() => {
  console.log("Effect");

  return () => {
    console.log("Cleanup");
  };
}, []);

// SIMPLIFIED DEVELOPMENT OUTPUT:

// Effect
// Cleanup
// Effect

// Component rendering is also checked separately.

// IMPORTANT:
// - These extra checks are development-only.
// - They do not happen in production.
// - Strict Mode does not mean React is rendering incorrectly.


// 18. STRICT MODE VS React.memo()

// STRICT MODE:
// Helps identify potential problems during development.
// Performs additional checks.

// React.memo():
// Helps skip unnecessary component renders when props remain unchanged.

// They serve completely different purposes.

// 19. IMPORTANT INTERVIEW QUESTIONS

// Q1. What triggers a React component re-render?
// State updates, parent rendering and consumed Context changes.

// Q2. Does every re-render update the DOM?
// No. React may calculate the same UI and commit no DOM changes.

// Q3. Why use React.memo()?
// To skip unnecessary rendering when props remain unchanged.

// Q4. Can React.memo prevent own state updates?
// No. Own state and Context changes can still trigger renders.

// Q5. Why use functional state updates?
// To calculate the next state using the previous queued state.

// Q6. What is batching?
// Grouping state updates to reduce unnecessary renders.

// Q7. What is reconciliation?
// Determining the necessary UI changes between renders.

// Q8. Why use cleanup functions?
// To release resources and prevent unwanted background work.

// Q9. What is Strict Mode?
// A development tool that helps identify potential problems.

// Q10. Does componentDidUpdate run during initial mounting?
// No. It runs after subsequent updates.

// Q11. Can Hooks be used in class components?
// No. Hooks are for function components and custom Hooks.

// Q12. What is the difference between useMemo and useCallback?
// useMemo memoizes values.
// useCallback memoizes function references.

// WHAT: Mounting creates and inserts the component into the DOM,
updating re-renders on state/prop/parent changes,
and unmounting cleans up and removes it from the DOM.

// WHY: Knowing when each phase runs prevents stale closures, infinite re-render loops,
and memory leaks from uncleaned timers or subscriptions.
// HOW: Use useEffect(..., []) for mount setup/unmount cleanup,
useEffect(..., [deps]) for update synchronization, and return a cleanup function to tear down resources.
*/

/*
          MERN EXPERIENCED DEVELOPER – DAY 11
       REACT PROPS, STATE, RENDERING & OPTIMISATION

1. PROPS IN REACT

// WHAT:
// Props (properties) pass data from parent to child components.

// WHY:
// Allow components to communicate and reuse data.

// HOW:
// Parent passes values as attributes.
// Child receives them through props.

// EXAMPLE:

function Parent() {
  return <Child name="Altaf" age={30} />;
}

function Child(props) {
  return (
    <h1>
      {props.name} - {props.age}
    </h1>
  );
}

// OUTPUT:
// Altaf - 30

// DESTRUCTURING PROPS:

function Child({ name, age }) {
  return <h1>{name} - {age}</h1>;
}

// props.name and { name } access the same property.
// Destructuring is shorter and cleaner.

// IMPORTANT:
// 1. Props are read-only from the child's perspective.
// 2. Parent can pass updated props.
// 3. Functions, objects, arrays and values can be passed.
// 4. Child can communicate with parent using callback props.

// PASSING FUNCTION AS PROP:

function Parent() {
  const [count, setCount] = useState(0);

  function updateCount() {
    setCount(prev => prev + 1);
  }

  return <Child onUpdate={updateCount} />;
}

function Child({ onUpdate }) {
  return <button onClick={onUpdate}>Update</button>;
}

// Child calls parent's function.
// Parent updates its own state.
// Child does not directly modify parent state.

/*

2. STATE IN REACT

// WHAT:
// State is data managed inside a component.
// State can change over time.

// WHY:
// To manage dynamic data and update the UI.

// HOW:
// useState() creates state and provides a setter function.

// EXAMPLE:

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </>
  );
}

// count = current state value.
// setCount = function used to request state update.
// 0 = initial state.

// IMPORTANT:
// 1. Never directly mutate state.
// 2. Use setter functions to update state.
// 3. State updates schedule rendering.
// 4. State belongs to a component instance.
// 5. React uses Object.is() to compare state values.

// DIRECT MUTATION (WRONG):

// count = count + 1;

// This does not notify React about a state update.

// CORRECT:

// setCount(count + 1);

/*

3. PROPS VS STATE

// PROPS:
// - Passed from parent to child.
// - Read-only for receiving component.
// - Used for communication.
// - Can receive updated values from parent.

// STATE:
// - Managed inside a component.
// - Updated through setter functions.
// - Used for dynamic component data.

// EXAMPLE:

function Parent() {
  const [name, setName] = useState("Altaf");

  return <Child username={name} />;
}

function Child({ username }) {
  return <h1>{username}</h1>;
}

// name = Parent's state.
// username = Child's prop.

// When Parent updates name, Child receives new props.

// LIFTING STATE UP:
// Moving shared state to the closest common parent.
// Allows sibling components to share and coordinate data.

/*
4. STATE UPDATES AND BATCHING

// WHAT:
// Batching groups multiple state updates together.

// WHY:
// Reduces unnecessary rendering work.

// VALUE-BASED UPDATES:

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}

// EXPECTED FINAL COUNT: 1

// WHY:
// All three calls use the same count value
// captured from the current render.

// FUNCTIONAL STATE UPDATES:

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}

// FINAL COUNT: 3

// WHY:
// Each updater receives the previous queued state value.

// DIFFERENCE:

// setCount(count + 1)
// Uses the state value from the current render.

// setCount(prev => prev + 1)
// Uses the previous queued state value.

// WHEN TO USE FUNCTIONAL UPDATES:
// 1. Next state depends on previous state.
// 2. Multiple updates happen together.
// 3. Avoiding stale state in callbacks.

// AUTOMATIC BATCHING:
// React 18 introduced automatic batching with createRoot().
// Updates inside React events, promises, timeouts and native event handlers can be batched.

/*

5. WHY COMPONENTS RE-RENDER

// Common reasons:
// 1. Component's own state changes.
// 2. Parent component re-renders.
// 3. Consumed Context value changes.
// 4. External store subscription reports an update.

// EXAMPLE:

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Update Parent
      </button>

      <Child />
    </>
  );
}

function Child() {
  console.log("Child rendered");

  return <h1>Child Component</h1>;
}

// When Parent re-renders, Child normally re-renders too.
// This happens even though Child receives no props.

// REACT.MEMO:

const Child = React.memo(function Child() {
  console.log("Child rendered");

  return <h1>Child Component</h1>;
});

// React.memo can skip rendering when props are unchanged.
// It uses shallow comparison of props.

// IMPORTANT:
// React.memo does not prevent re-renders caused by:
// 1. Child's own state updates.
// 2. Consumed Context value changes.
// 3. Other relevant external store updates.

// React.memo is an optimisation, not a guarantee.

/*
6. RECONCILIATION

// WHAT:
// Reconciliation is the process of comparing previous and new element trees to determine necessary UI changes.

// WHY:
// To update the UI without unnecessarily recreating the entire DOM.

// EXAMPLE 1: DIFFERENT ELEMENT TYPES

// PREVIOUS:
<div>Hello</div>

// NEW:
<span>Hello</span>

// React replaces the old div with a new span.

// EXAMPLE 2: SAME ELEMENT TYPE

// PREVIOUS:
<h1>Hello</h1>

// NEW:
<h1>Welcome</h1>

// React can preserve the existing h1 DOM element and update its text.

// EXAMPLE 3: DIFFERENT COMPONENT TYPES

// PREVIOUS:
<Profile />

// NEW:
<Dashboard />

// At the same position, React treats these as
// different component identities.
// Old component unmounts.
// New component mounts.
// Previous component state is reset.

// THREE IMPORTANT TERMS:

// RENDERING:
// Calls components to calculate their output.

// RECONCILIATION:
// Compares previous and new element trees.

// COMMIT:
// Applies necessary changes to the actual DOM.

// IMPORTANT:
// Rendering does not always mean DOM updates.
// React can render and determine that no DOM change is necessary.

/*

7. VIRTUAL DOM VS REAL DOM

// REAL DOM:
// Browser's representation of an HTML document.
// Actual DOM nodes displayed by the browser.
// Can be manipulated using JavaScript.

// EXAMPLE:

document.getElementById("title").innerText = "Hello";

// VIRTUAL DOM:
// Common term for React's in-memory representation
// of UI elements.

// EXAMPLE:

function App() {
  return <h1>Hello World</h1>;
}

// React creates an element description representing the requested UI.

// DIFFERENCE:

// VIRTUAL DOM:
// - In-memory UI representation.
// - Managed by React.
// - Used during rendering and reconciliation.

// REAL DOM:
// - Actual browser DOM.
// - Displays the UI.
// - Updated during commit.

// IMPORTANT:
// Virtual DOM is not automatically faster than direct DOM manipulation.
// React provides declarative UI management and
// determines necessary DOM updates.

/*
8. REACT FIBER

// WHAT:
// Fiber is React's internal reconciliation architecture.
// Introduced in React 16.

// WHY:
// Older rendering architecture made long rendering work
// difficult to interrupt.

// Fiber provides:
// 1. Scheduling rendering work.
// 2. Prioritising updates.
// 3. Pausing and resuming rendering.
// 4. Supporting concurrent rendering.

// WHAT IS A FIBER NODE?
// An internal JavaScript object representing a unit of work associated with a React element or component.

// It stores information such as:
// - Component type.
// - Props and state.
// - Parent, child and sibling relationships.
// - Pending work.

// TWO IMPORTANT PHASES:

// RENDER PHASE:
// - Calculates UI changes.
// - Builds work-in-progress Fiber tree.
// - Can be interrupted or restarted.
// - Does not apply DOM changes.

// COMMIT PHASE:
// - Applies necessary DOM changes.
// - Runs relevant commit operations.
// - Cannot be interrupted midway.

// FIBER VS VIRTUAL DOM:

// Virtual DOM = Describes the UI.
// Fiber = Manages rendering and reconciliation work.

// IMPORTANT:
// Fiber is not another name for Virtual DOM.

/*
9. KEYS IN REACT

// WHAT:
// Keys help React identify list elements.

// WHY:
// To track which items are added, removed or changed.

// EXAMPLE:

function Users() {
  const users = [
    { id: 1, name: "Altaf" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "John" }
  ];

  return (
    <>
      {users.map(user => (
        <h1 key={user.id}>{user.name}</h1>
      ))}
    </>
  );
}

// IMPORTANT:
// 1. Keys should be unique among siblings.
// 2. Prefer stable database IDs.
// 3. Keys are not passed as normal props.
// 4. Keys help React maintain element identity.

// INDEX AS KEY:

users.map((user, index) => (
  <h1 key={index}>{user.name}</h1>
));

// WHY CAN IT CAUSE PROBLEMS?
// When items are inserted, deleted or reordered,
// React may associate existing component state with the wrong item.

// Index keys are acceptable for static lists that never change order or length.

// CHANGING A KEY:
// React treats it as a different component identity.
// Old component unmounts.
// New component mounts.
// Previous state is reset.

/*
10. REACT RENDERING OPTIMISATION

// A. REACT.MEMO
// Memoises component rendering.
// Can skip rendering when props are unchanged.

// EXAMPLE:

const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");

  return <h1>{name}</h1>;
});

// Useful when child rendering is expensive or when avoiding unnecessary renders matters.


// B. USEMEMO
// Memoises a calculated value.
// Recalculates when dependencies change.

// EXAMPLE:

const filteredUsers = useMemo(() => {
  return users.filter(user => user.active);
}, [users]);

// WHY:
// Avoids repeating expensive calculations when dependencies have not changed.

// IMPORTANT:
// useMemo is a performance optimisation.
// Do not use it for every calculation.


// C. USECALLBACK
// Memoises a function reference.
// Returns the same function between renders while dependencies remain unchanged.

// EXAMPLE:

const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);

// WHY:
// Useful when passing callbacks to memoised children or when stable function identity is required.


// D. REACT.LAZY
// Loads a component on demand using dynamic import.

// EXAMPLE:

const Dashboard = React.lazy(
  () => import("./Dashboard")
);

// E. SUSPENSE
// Displays fallback UI while lazy component loads.

// EXAMPLE:

<Suspense fallback={<p>Loading...</p>}>
  <Dashboard />
</Suspense>


// F. CODE SPLITTING
// Divides JavaScript into smaller bundles.
// Allows code to load when needed.
// Reduces initial JavaScript loading cost.

// G. PAGINATION
// Displays records in smaller batches.
// Avoids loading and displaying thousands of records simultaneously.

// H. VIRTUALISATION
// Renders only visible list items.
// Useful for very large lists.

// I. DEBOUNCING
// Delays execution until the user stops triggering an event for a specified time.
// Useful for search inputs and API requests.

// OPTIMISATION COMPARISON:

// React.memo = Component rendering optimisation.
// useMemo = Calculated value memoisation.
// useCallback = Function reference memoisation.
// React.lazy = Component lazy loading.
// Code splitting = Dividing JavaScript into bundles.
// Pagination = Loading records in smaller batches.
// Virtualisation = Rendering visible list items only.
// Debouncing = Reducing frequent function execution.

/*
11. PRACTICAL INTERVIEW DEBUGGING

// QUESTION 1: WHY DOES REACT.MEMO FAIL HERE?

const Child = React.memo(({ user }) => {
  return <h1>{user.name}</h1>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <Child user={{ name: "Altaf" }} />
    </>
  );
}

// ANSWER:
// Parent creates a new object on every render.
// New object has a different reference.
// React.memo shallow comparison detects changed props.
// Child re-renders.

// SOLUTION:

function Parent() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => {
    return { name: "Altaf" };
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <Child user={user} />
    </>
  );
}

// Now user reference remains stable.
// React.memo can skip Child's unnecessary render.

// QUESTION 2: WHY DOES THIS INCREASE COUNT BY ONLY 1?

setCount(count + 1);
setCount(count + 1);
setCount(count + 1);

// ANSWER:
// All updates use the same current render state.

// SOLUTION:

setCount(prev => prev + 1);
setCount(prev => prev + 1);
setCount(prev => prev + 1);

// Final increase = 3.


// QUESTION 3: WHY CAN INDEX KEYS CAUSE PROBLEMS?

// ANSWER:
// After deleting an item, indexes shift.
// React can associate existing component state
// with the wrong list item.

// SOLUTION:
// Use stable unique IDs.

/*

12. IMPORTANT INTERVIEW QUICK REVISION

// Props:
// Pass data from parent to child.

// State:
// Data managed inside a component.

// Lifting state up:
// Moving shared state to the closest common parent.

// Batching:
// Grouping state updates to reduce rendering work.

// Functional update:
// Uses previous queued state.

// Re-render:
// Recalculates component output.

// React.memo:
// Can skip rendering when props are unchanged.

// Reconciliation:
// Compares previous and new element trees.

// Virtual DOM:
// In-memory representation of UI elements.

// Real DOM:
// Actual browser DOM.

// Fiber:
// React's internal rendering and reconciliation architecture.

// Render phase:
// Calculates changes and builds work-in-progress tree.

// Commit phase:
// Applies necessary DOM changes.

// Keys:
// Help React identify list elements.

// useMemo:
// Caches calculated values.

// useCallback:
// Caches function references.

// React.lazy:
// Loads components on demand.

// Code splitting:
// Divides JavaScript into smaller bundles.

// Pagination:
// Displays records in smaller batches.

// Virtualisation:
// Renders only visible items.

// Debouncing:
// Delays execution until triggering activity stops.

*/

