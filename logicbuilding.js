/*
MERN DEVELOPER TRAINING — DAY 1 & DAY 2
LOGIC BUILDING + BACKEND FUNDAMENTALS
=========================================================
DAY 1 — CLIENT, SERVER, DATABASE & VALIDATION
=========================================================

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

---------------------------------------------------------
2. FRONTEND RESPONSIBILITY
---------------------------------------------------------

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

---------------------------------------------------------
3. BACKEND RESPONSIBILITY
---------------------------------------------------------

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

A user can bypass React and send a request directly
using Postman, curl, or another application.

Therefore, backend validation is mandatory.

---------------------------------------------------------
4. FRONTEND VALIDATION VS BACKEND VALIDATION
---------------------------------------------------------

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

Backend validation is the actual security boundary
for accepting or rejecting data.

---------------------------------------------------------
5. COMPLETE LOGIN REQUEST FLOW
---------------------------------------------------------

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

---------------------------------------------------------
6. PASSWORD HASHING
---------------------------------------------------------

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

---------------------------------------------------------
7. DATABASE RESPONSIBILITY
---------------------------------------------------------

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

---------------------------------------------------------
8. ERROR HANDLING
---------------------------------------------------------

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

---------------------------------------------------------
9. HTTP RESPONSE STATUS CODES
---------------------------------------------------------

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

=========================================================
DAY 1 — REQUEST FLOW LOGIC
=========================================================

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

=========================================================
DAY 2 — HTTP, REST API & DEBUGGING
=========================================================
---------------------------------------------------------
1. WHAT IS HTTP?
---------------------------------------------------------

HTTP stands for Hypertext Transfer Protocol.

It is a communication protocol used by clients and
servers to exchange information.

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

HTTPS helps protect communication from being read
or modified by unauthorized parties while in transit.

---------------------------------------------------------
2. WHAT IS AN API?
---------------------------------------------------------

API stands for Application Programming Interface.

An API provides a way for different software systems
to communicate with each other.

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

---------------------------------------------------------
3. WHAT IS A REST API?
---------------------------------------------------------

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

---------------------------------------------------------
4. HTTP METHODS
---------------------------------------------------------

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

The client generally sends the complete representation
of the resource to replace.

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

---------------------------------------------------------
5. PUT VS PATCH
---------------------------------------------------------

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

---------------------------------------------------------
6. REQUEST ANATOMY
---------------------------------------------------------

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

---------------------------------------------------------
7. RESPONSE ANATOMY
---------------------------------------------------------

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

---------------------------------------------------------
8. COMMON HTTP STATUS CODES
---------------------------------------------------------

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

Gateway received an invalid response from an upstream
server.


503 = Service Unavailable

Service temporarily unavailable.


504 = Gateway Timeout

Gateway did not receive a timely response from
an upstream server.

---------------------------------------------------------
9. IMPORTANT STATUS CODE LOGIC
---------------------------------------------------------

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

A request being technically valid does not mean
the requested resource exists.

A 404 is not automatically a frontend bug.

It may simply mean the requested resource
does not exist.

=========================================================
DAY 2 — DEBUGGING LOGIC
=========================================================
---------------------------------------------------------
1. HOW A DEVELOPER SHOULD DEBUG
---------------------------------------------------------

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

---------------------------------------------------------
2. DEBUGGING A 500 ERROR
---------------------------------------------------------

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

A 500 response means the server reports an
unexpected failure.

The actual cause may be:

    Incorrect code.
    Incorrect configuration.
    Database failure.
    Unexpected data.
    Missing error handling.

---------------------------------------------------------
3. BUG VS ERROR RESPONSE
---------------------------------------------------------

BUG:

    A defect in code, logic, or configuration.

Example:

    Developer forgets to check whether the enquiry
    exists before returning success.

ERROR RESPONSE:

    An API response communicating that an operation
    failed or could not be completed.

Example:

    User enters an invalid email.

    Backend returns 400 Bad Request.

This does not necessarily mean the application
has a bug.

The application may be behaving correctly.

=========================================================
DAY 2 — LOGIC BUILDING EXERCISE
=========================================================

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

---------------------------------------------------------
WHAT IS WRONG WITH THIS CODE?
---------------------------------------------------------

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

---------------------------------------------------------
CORRECT LOGIC
---------------------------------------------------------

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

---------------------------------------------------------
IMPROVED CODE
---------------------------------------------------------

app.patch("/api/enquiries/:id", async (req, res) => {

    try {

        const { id } = req.params;
        const { status } = req.body;

        // Validate ID format
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid enquiry ID"
            });
        }

        // Validate status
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

        // Update enquiry
        const enquiry = await Enquiry.findByIdAndUpdate(
            id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        // Check whether enquiry exists
        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        // Successful update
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

---------------------------------------------------------
WHY IS THIS CODE BETTER?
---------------------------------------------------------

It validates the input.

It checks the ID format.

It checks the allowed status.

It enables Mongoose update validators.

It checks whether the enquiry actually exists.

It returns 404 when the resource is missing.

It returns 200 only when the update succeeds.

It handles unexpected errors.

IMPORTANT:

    No exception does not automatically mean
    the business operation succeeded.

    Always verify the result of the operation.

=========================================================
DAY 2 — INTERVIEW ANSWER
=========================================================

QUESTION:

Explain how your MERN application handles an enquiry.


ANSWER:

"When a user submits an enquiry, React collects
the form data and performs basic frontend validation.

If the data is valid, React sends a POST request
to the Express backend.

The backend independently validates the incoming data
and executes the business logic.

If the enquiry is valid, Express stores it in MongoDB.

After successful creation, the backend returns
a 201 Created response.

React then handles the response and displays
a success message to the user.

If any validation or server-side error occurs,
the backend returns an appropriate status code
and React displays the relevant error message."

=========================================================
DAY 1 & DAY 2 — IMPORTANT DEVELOPER MINDSET
=========================================================
1. Never trust frontend validation alone.

2. Never expose database credentials in frontend code.

3. Never assume a request succeeded just because
   the frontend sent it.

4. Always inspect the server response.

5. Use appropriate HTTP methods.

6. Use appropriate status codes.

7. Validate data before database operations.

8. Check whether a resource exists before
   reporting a successful update or deletion.

9. Do not blindly change code when debugging.

10. Reproduce the issue before fixing it.

11. Understand WHY the code is failing.

12. Retest after fixing the issue.

13. An API response and a code bug are not
    necessarily the same thing.

14. A valid request may still return 404 if
    the requested resource does not exist.

15. A 200 response should reflect the actual
    successful outcome of the operation.
*/
/*
DAY 3 — ASYNCHRONOUS JAVASCRIPT
TRAINING: SOUND LIKE AN EXPERIENCED MERN DEVELOPER

OBJECTIVES
------------------------------------------------------------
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
Asynchronous operations allow JavaScript to initiate an operation
that may take time without blocking the current JavaScript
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
5. B executes when the callback becomes eligible to run
   and the JavaScript execution can process it.

IMPORTANT:

JavaScript does not need to sit idle while waiting
for asynchronous operations.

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

Long-running synchronous JavaScript occupies the Call Stack
and can prevent the Event Loop from processing callbacks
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

It means the callback becomes eligible after the timer threshold,
but it still needs to wait until the current synchronous execution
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
Callback executes when the stack
and runtime scheduling allow it


IMPORTANT:

0 milliseconds does not mean zero execution delay.


5. PROMISES
A Promise represents the eventual outcome of an asynchronous
operation.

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

Executes after the Promise settles,
whether fulfilled or rejected.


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

async/await makes asynchronous code easier to read
by allowing us to write it in a sequential style.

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

Waits for the awaited Promise to settle before continuing
the execution of that async function.

It does not freeze the entire Node.js server.

While an asynchronous operation is pending,
Node.js can make progress on other eligible work.


TRY:

Contains the code that may result in an error.


CATCH:

Handles errors when execution inside try throws,
including rejection of an awaited Promise.


IMPORTANT:

await does not block the entire Node.js server.

It suspends the progress of the current async function
at the await expression while the awaited operation is pending.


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

In this example, Promise microtasks are processed before
timer callbacks once the synchronous execution completes.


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

Promise microtasks are processed before timer callbacks
in this example.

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


Node.js doesn't have to wait for User A's database response
before it can start making progress on User B's request.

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
CPU-intensive synchronous code can block the Event Loop
and delay other requests.

INTERVIEW ANSWER:

Node.js uses an event-driven, non-blocking I/O model.
When a request initiates a database operation,
Node.js doesn't need to block the entire server
while waiting for the database response.

It can continue making progress on other requests
and resume the relevant operation when the database
response becomes available.

This allows Node.js to handle concurrent I/O efficiently.

11. ASYNC DEBUGGING CHECKLIST

When an asynchronous operation fails,
do not randomly change the code.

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

Because await is missing,
parks contains the Promise instead of the resolved park data.

The frontend may receive the wrong data.

IMPORTANT:

This does not necessarily throw a TypeError.

The code may execute successfully
but still produce incorrect output.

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

A program can run without throwing an error
and still produce the wrong result.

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

After synchronous execution completes,
the callbacks execute in their scheduling order here.

B was scheduled before D.


MY SCORE:

10/10

ASSESSMENT:

Excellent output prediction.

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


MY SCORE:

7/10


WEAKNESS:

Output prediction was correct.

But the explanation of the Call Stack
needed more precision.


CORRECT TERMINOLOGY:

JavaScript executes function calls using the Call Stack.

When a function is called,
its execution context is pushed onto the stack.

When the function completes,
it is popped off the stack.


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

After the synchronous execution finishes,
the Promise microtask is processed.


MY SCORE:

8/10


WEAKNESS:

The logic was correct.

I need to understand the Microtask Queue
instead of simply saying:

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

Without await,
parks contains the Promise instead of the resolved data.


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

MY SCORE:

8.5/10

STRENGTH:

I identified the practical fix.

WEAKNESS:

I incorrectly assumed the missing await
would necessarily throw a TypeError.

REMEMBER:

Sometimes code doesn't crash.

It simply returns the wrong result.

17. DAY 3 EXERCISE 5 — INTERVIEW ANSWER

QUESTION:

How does Node.js handle multiple incoming requests
when it is waiting for a database response?

MY ORIGINAL ANSWER:

Node.js uses an event-driven model instead of blocking.
The code continues while waiting for the database response.

MY SCORE:

8/10


INTERVIEW-READY ANSWER:

Node.js uses an event-driven, non-blocking I/O model.

When a request initiates a database operation,
Node.js doesn't need to block the entire server
while waiting for the database response.

It can continue processing other requests
and resume the relevant operation
when the database response becomes available.

This allows it to handle concurrent I/O efficiently.

18. MY DAY 3 SCORECARD

Output Prediction:
10/10

Call Stack:
7/10

Promises:
8/10

Async Debugging:
8.5/10

Interview Communication:
8/10

OVERALL:

8.3/10


RESULT:

PASSED.


19. THREE MISTAKES I MUST ELIMINATE

MISTAKE 1:

Saying:

"JavaScript runs on stack references."


CORRECT:

JavaScript executes function calls using the Call Stack.


MISTAKE 2:

Assuming every bug throws an error.

CORRECT:

A program can execute without throwing an exception
and still produce incorrect results.

MISTAKE 3:

Giving vague explanations such as:

"Because it's asynchronous."

CORRECT:

Explain precisely:

- What executes synchronously.
- What operation is initiated.
- What is waiting.
- What happens next.
- When the callback or continuation can execute.

20. DAY 3 FINAL REVISION
SYNCHRONOUS:

Code executes sequentially.
The next statement waits for the current statement.

ASYNCHRONOUS:

Operations can be initiated without blocking JavaScript
while waiting for completion.

CALL STACK:

Tracks active function calls.

PUSH:

Adds a function call to the stack.

POP:

Removes a completed function call.

EVENT LOOP:

Coordinates the processing of eligible asynchronous callbacks
after synchronous execution.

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

Declares an asynchronous function.
An async function returns a Promise.

AWAIT:

Waits for an awaited Promise to settle
within the async function.

It does not block the entire Node.js server.

MICROTASKS:

Promise callbacks such as .then()
are scheduled as microtasks.

NODE.JS:

Uses an event-driven, non-blocking I/O model.

It can make progress on other requests
while asynchronous I/O is pending.

DEBUGGING:

Do not assume the code crashed.

Inspect the actual value.

A Promise is not the same as its resolved value.

Missing await may cause incorrect output
without throwing an error.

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

Hoisting is JavaScript's behavior of processing declarations
during the creation of an execution context before executing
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

// Output: Hello

Function declarations are available before their position
in the code during execution context creation.

However, function expressions assigned to let or const cannot
be accessed before initialization.

6. LEXICAL SCOPE
Lexical scope means a function can access variables from
the scope in which it was physically written.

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
A closure occurs when a function retains access to variables
from its surrounding lexical scope, even after the outer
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
Variables declared inside a function cannot normally be
accessed outside that function.

Example:

function createUser() {
    let username = "Altaf";
    return username;
}

const user = createUser();

console.log(user); // Altaf

console.log(username); // ReferenceError

Reason:
username belongs to createUser's local scope.

9. COMMON INTERVIEW MISTAKES
- Thinking var respects block scope.
- Confusing undefined with ReferenceError.
- Thinking hoisting literally moves code.
- Forgetting that let and const have a TDZ.
- Assuming closures create a new variable every time.
- Forgetting that a closure can preserve state.
- Confusing function scope with block scope.

10. INTERVIEW ANSWER — CLOSURE
A closure is a function that retains access to variables
from its surrounding lexical scope, even after the outer
function has finished executing.

Closures are useful for maintaining state, data privacy,
callbacks, and event handling.
*/

/*
DAY 5 - JAVASCRIPT LOGIC BUILDING
TOPIC: ARRAYS, LOOPS, CONDITIONS & PATTERN RECOGNITION

1. ARRAY ITERATION
Arrays store multiple values in a single variable.

const numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

LOGIC:
- Array indexing starts from 0.
- numbers.length gives the total number of elements.
- numbers[i] accesses the current element.
- i++ moves to the next index.


2. ACCUMULATOR PATTERN - SUM OF ARRAY

const numbers = [5, 10, 15, 20, 25];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log(sum); // 75

LOGIC:
- Initialize sum with 0.
- Add each array element to sum.
- Maintain the updated value during every iteration.

sum += numbers[i] is equivalent to:
sum = sum + numbers[i];


3. COUNT POSITIVE NUMBERS

const numbers = [-5, 10, -2, 15, 0, 20, -8];
let positive = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
        positive++;
    }
}

console.log(positive); // 3

LOGIC:
- Check each number.
- If the number is greater than zero, increment count.
- Zero is neither positive nor negative.

IMPORTANT:
n > 0          // Positive
n < 0          // Negative
n === 0        // Zero
n % 2 === 0    // Even
n % 2 !== 0    // Odd


4. FIND THE LARGEST NUMBER

const numbers = [12, 45, 7, 89, 23, 56];
let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}

console.log(max); // 89

LOGIC:
- Assume the first element is the largest.
- Compare every remaining element.
- If a bigger number appears, update max.
- Continue until the loop finishes.

IMPORTANT:
We start from i = 1 because index 0 is
already stored in max.


5. COUNT EVEN AND ODD NUMBERS

const numbers = [2, 7, 10, 13, 16, 19, 22, 25];

let even = 0;
let odd = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        even++;
    } else {
        odd++;
    }
}

console.log(even); // 4
console.log(odd);  // 4

LOGIC:
- Modulus (%) returns the remainder.
- Even numbers have remainder 0 when divided by 2.
- Otherwise, the number is odd.
- if/else avoids writing two separate conditions.


6. REVERSE ARRAY USING A LOOP

const numbers = [10, 20, 30, 40, 50];

for (let i = numbers.length - 1; i >= 0; i--) {
    console.log(numbers[i]);
}

OUTPUT:
50
40
30
20
10

LOGIC:
- numbers.length - 1 gives the last index.
- i >= 0 ensures the loop reaches index 0.
- i-- moves backward.
- Only one loop is required.

IMPORTANT:
Forward iteration: i++
Reverse iteration: i--


7. FIND SECOND-LARGEST DISTINCT NUMBER

const numbers = [10, 50, 30, 80, 20, 60];

let largest = -Infinity;
let secondLargest = -Infinity;

for (let i = 0; i < numbers.length; i++) {

    const current = numbers[i];

    if (current > largest) {

        // Preserve the previous largest value.
        secondLargest = largest;

        // Update the largest value.
        largest = current;

    } else if (
        current < largest &&
        current > secondLargest
    ) {

        // Update second-largest value.
        secondLargest = current;
    }
}

console.log("Largest:", largest);         // 80
console.log("Second largest:", secondLargest); // 60

LOGIC:
- Maintain two variables simultaneously.
- largest stores the highest number.
- secondLargest stores the second-highest distinct number.

FIRST CONDITION:
If current > largest:
1. Move previous largest into secondLargest.
2. Update largest with current.

SECOND CONDITION:
If current < largest AND current > secondLargest:
- Update secondLargest with current.

WHY UPDATE secondLargest FIRST?

Because updating largest first would overwrite
the previous largest value.

WHY USE -Infinity?

It allows even negative array values to be
compared correctly.

DUPLICATE HANDLING:
If current === largest, both conditions fail
and the duplicate is ignored.

This solution finds the second-largest DISTINCT
number, not the second element after sorting.


8. IMPORTANT JAVASCRIPT OPERATORS

i++       // Increment by 1
i--       // Decrement by 1
%         // Modulus / remainder
&&        // Both conditions must be true
||        // At least one condition must be true
===       // Strict equality
!==       // Strict inequality
>         // Greater than
<         // Less than
>=        // Greater than or equal to
<=        // Less than or equal to
continue  // Skip current iteration


9. IMPORTANT LOGIC-BUILDING PATTERNS

ACCUMULATOR:
let sum = 0;
sum += value;

COUNTER:
let count = 0;
count++;

MAXIMUM:
let max = numbers[0];
if (current > max) {
    max = current;
}

MINIMUM:
let min = numbers[0];
if (current < min) {
    min = current;
}

TRACKING TWO VALUES:
Maintain largest and secondLargest separately.

REVERSE ITERATION:
Start from the last index and decrement.


10. INTERVIEW TAKEAWAYS

Q1. Why do arrays start from index 0?
A. JavaScript uses zero-based indexing.

Q2. Why initialize sum with 0?
A. Zero is the neutral starting value for addition.

Q3. Why initialize max with the first element?
A. We need an actual array value for comparison.

Q4. What is the difference between i++ and i--?
A. i++ moves forward; i-- moves backward.

Q5. Why use two variables for second-largest?
A. We need to track two different values simultaneously.

Q6. Why update secondLargest before largest?
A. To preserve the previous largest value.

Q7. What does && mean?
A. Both conditions must be true.

Q8. What is an accumulator?
A. A variable that maintains and updates a running result.

*/
/*
=========================================================
DAY 6 — LOGIC BUILDING
=========================================================

TODAY'S TOPICS:
1. Counting occurrences
2. Frequency counting
3. Finding duplicates
4. Finding unique numbers
5. Finding the most repeated number
6. Nested loops (outer loop + inner loop)
7. Conditions and variable tracking


=========================================================
1. COUNTING OCCURRENCES
=========================================================

const numbers = [10, 20, 10, 30, 20, 10, 40];

let count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === numbers[0]) {
        count++;
    }
}

console.log(count); // 3


HOW IT WORKS:

Imagine the array is a row of boxes:

Index:   0    1    2    3    4    5    6
Value:  10   20   10   30   20   10   40

We want to count how many times 10 appears.

STEP 1:
let count = 0;

We start with an empty counting machine.

count = 0 means:
"I haven't found any 10 yet."

STEP 2:
The loop starts with i = 0.

numbers[i] means:
"Give me the value inside the box at position i."

STEP 3:
The IF condition checks:

numbers[i] === numbers[0]

It asks:
"Is the current number equal to 10?"

STEP 4:
If the condition is TRUE:

count++;

Means:
"Add 1 to my counter."

If the condition is FALSE:
Do nothing.


LOOP PROCESS:

i = 0
numbers[0] = 10
10 === 10 → TRUE
count = 1

i = 1
numbers[1] = 20
20 === 10 → FALSE
count = 1

i = 2
numbers[2] = 10
10 === 10 → TRUE
count = 2

i = 3
numbers[3] = 30
30 === 10 → FALSE
count = 2

i = 4
numbers[4] = 20
20 === 10 → FALSE
count = 2

i = 5
numbers[5] = 10
10 === 10 → TRUE
count = 3

i = 6
numbers[6] = 40
40 === 10 → FALSE
count = 3

LOOP ENDS.

FINAL COUNT = 3


IMPORTANT:
The loop is like a person walking past every box.
The IF condition is like asking the person:
"Is this box holding the number I'm looking for?"

If YES → increase the count.
If NO → keep walking.



=========================================================
2. FREQUENCY COUNTING
=========================================================

const numbers = [10, 20, 10, 30, 20, 10, 40];

let count10 = 0;
let count20 = 0;
let count30 = 0;
let count40 = 0;

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] === 10) {
        count10++;
    }
    else if (numbers[i] === 20) {
        count20++;
    }
    else if (numbers[i] === 30) {
        count30++;
    }
    else if (numbers[i] === 40) {
        count40++;
    }
}

console.log(count10); // 3
console.log(count20); // 2
console.log(count30); // 1
console.log(count40); // 1


HOW IT WORKS:

Imagine you have 4 separate baskets:

Basket 10 → count10
Basket 20 → count20
Basket 30 → count30
Basket 40 → count40

The loop picks one number at a time.

IF the number is 10:
Put one count into basket 10.

ELSE IF the number is 20:
Put one count into basket 20.

ELSE IF the number is 30:
Put one count into basket 30.

ELSE IF the number is 40:
Put one count into basket 40.


WHY ELSE IF?

Imagine the current number is 20.

JavaScript checks:

Is it 10? → NO
Is it 20? → YES

count20 increases.

Because an else-if chain has found its matching condition,
the remaining else-if conditions are skipped for that iteration.

The loop then moves to the next array element.


LIMITATION:

This works when we know the possible numbers beforehand.

If we have 10,000 different numbers, creating 10,000
variables would be impractical.

Later, we will use objects to store frequency dynamically.



=========================================================
3. FINDING DUPLICATES — NESTED LOOPS
=========================================================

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

console.log(duplicates); // [5, 10]


=========================================================
UNDERSTANDING NESTED LOOPS LIKE A CHILD
=========================================================

Imagine:

OUTER LOOP = Teacher selecting one student.
INNER LOOP = Teacher checking that student against
              every student in the classroom.

The outer loop says:
"Let's investigate the number 5."

The inner loop says:
"Now let's compare this 5 with every number in the array."


ARRAY:

Index:   0    1    2    3    4    5    6    7
Value:   5   10   20    5   30   10   40    5


=========================================================
OUTER LOOP — i
=========================================================

The outer loop selects a number.

i = 0 → selects 5
i = 1 → selects 10
i = 2 → selects 20
i = 3 → selects 5
i = 4 → selects 30
i = 5 → selects 10
i = 6 → selects 40
i = 7 → selects 5

The outer loop does not count duplicates itself.

It only says:
"Which number are we investigating now?"


=========================================================
INNER LOOP — j
=========================================================

The inner loop compares the selected number with EVERY
number in the array.

When i = 0:

numbers[i] = 5

The inner loop starts:

j = 0 → 5 === 5  → TRUE  → count = 1
j = 1 → 5 === 10 → FALSE → count = 1
j = 2 → 5 === 20 → FALSE → count = 1
j = 3 → 5 === 5  → TRUE  → count = 2
j = 4 → 5 === 30 → FALSE → count = 2
j = 5 → 5 === 10 → FALSE → count = 2
j = 6 → 5 === 40 → FALSE → count = 2
j = 7 → 5 === 5  → TRUE  → count = 3

INNER LOOP FINISHED.

count = 3


=========================================================
WHY DOES count RESET TO ZERO?
=========================================================

let count = 0;

This is placed INSIDE the outer loop.

That means:

Every time the outer loop selects a new number,
we start a brand-new counting process.

When i = 0 → count 5 → count = 3

Outer loop moves to i = 1.

let count = 0;

The old count is no longer needed.

We reset it because now we are counting the occurrences
of 10, not 5.

If we didn't reset count, the previous number's count
would contaminate the next number's result.


=========================================================
WHAT HAPPENS AFTER THE INNER LOOP?
=========================================================

if (count > 1 && !duplicates.includes(numbers[i]))

This is a gate with TWO locks.

LOCK 1:
count > 1

Question:
"Did this number appear more than once?"

If count = 1 → NO
If count = 2 → YES
If count = 3 → YES

LOCK 2:
!duplicates.includes(numbers[i])

Question:
"Have I already stored this duplicate?"

! means NOT.

If duplicates already contains 5:

duplicates.includes(5) → TRUE
!true → FALSE

So 5 won't be added again.

If duplicates doesn't contain 10:

duplicates.includes(10) → FALSE
!false → TRUE

So 10 can be added.


&& MEANS BOTH CONDITIONS MUST BE TRUE.

Condition 1: Is it a duplicate?
Condition 2: Have I not stored it yet?

BOTH YES → Store it.

Otherwise → Ignore it.


FINAL RESULT:

duplicates = [5, 10]



=========================================================
4. FINDING UNIQUE NUMBERS
=========================================================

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

console.log(unique); // [20, 30, 40]


LOGIC:

Outer loop:
Select one number.

Inner loop:
Compare the selected number with every number.

Count:
Record how many matches were found.

IF count === 1:
The number appeared exactly once.

Store it in the unique array.


=========================================================
HOW DOES nonunique WORK?
=========================================================

let nonunique = 0;

Think of it as the empty seat number in your result array.

Initially:

unique = []
nonunique = 0

First unique number found = 20

unique[0] = 20

nonunique++;

Now nonunique = 1


Next unique number found = 30

unique[1] = 30

nonunique++;

Now nonunique = 2


Next unique number found = 40

unique[2] = 40

nonunique++;

Now nonunique = 3


FINAL ARRAY:

Index:  0   1   2
Value: 20  30  40


WHY NOT USE i?

Because i represents the position in the ORIGINAL array.

nonunique represents the position in the NEW array.

They have different jobs.



=========================================================
5. FINDING THE MOST FREQUENT NUMBER
=========================================================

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

console.log(mostrep); // 90


=========================================================
HOW DOES maxcount WORK?
=========================================================

Imagine a competition.

Every number gets a chance to show how many times
it appears in the array.

maxcount = the current winning score.

mostrep = the current winner.


INITIAL STATE:

maxcount = 0
mostrep = 0


OUTER LOOP SELECTS 100:

Inner loop counts 100 → 2 occurrences.

Is 2 > 0?

YES!

Update:

maxcount = 2
mostrep = 100

100 is currently the winner.


OUTER LOOP SELECTS 25:

Inner loop counts 25 → 1 occurrence.

Is 1 > 2?

NO!

The winner stays 100.


OUTER LOOP SELECTS 75:

Inner loop counts 75 → 2 occurrences.

Is 2 > 2?

NO!

The winner stays 100.

IMPORTANT:
We used > and not >=.

If we used >=, a number with the same frequency
could replace the current winner.


OUTER LOOP SELECTS 90:

Inner loop counts 90 → 3 occurrences.

Is 3 > 2?

YES!

Update:

maxcount = 3
mostrep = 90

90 becomes the new winner.


REMAINING NUMBERS:

60 → 1 occurrence → doesn't beat 3
90 → 3 occurrences → doesn't beat 3
90 → 3 occurrences → doesn't beat 3


FINAL STATE:

maxcount = 3
mostrep = 90

The winner is 90 because it appeared 3 times.


=========================================================
6. HOW NESTED LOOPS ACTUALLY RUN
=========================================================

IMPORTANT RULE:

THE INNER LOOP COMPLETES ALL ITS ITERATIONS
BEFORE THE OUTER LOOP MOVES TO THE NEXT ITERATION.


Imagine:

for (let i = 0; i < 3; i++) {

    for (let j = 0; j < 3; j++) {

        console.log(i, j);

    }

}


EXECUTION:

i = 0
    j = 0 → print 0, 0
    j = 1 → print 0, 1
    j = 2 → print 0, 2

Inner loop FINISHED.

i = 1
    j = 0 → print 1, 0
    j = 1 → print 1, 1
    j = 2 → print 1, 2

Inner loop FINISHED.

i = 2
    j = 0 → print 2, 0
    j = 1 → print 2, 1
    j = 2 → print 2, 2

Inner loop FINISHED.

OUTPUT:

0 0
0 1
0 2
1 0
1 1
1 2
2 0
2 1
2 2


THINK OF IT LIKE THIS:

Outer loop = 3 floors of a building.

Inner loop = 3 rooms on each floor.

You cannot finish floor 1 by visiting only one room.

You visit:
Floor 1 → Room 1 → Room 2 → Room 3
Floor 2 → Room 1 → Room 2 → Room 3
Floor 3 → Room 1 → Room 2 → Room 3


=========================================================
7. IMPORTANT VARIABLES AND THEIR JOBS
=========================================================

i:
Selects the current element in the outer loop.

j:
Selects the element being compared in the inner loop.

count:
Counts how many matches the selected element has.

maxcount:
Stores the highest frequency found so far.

mostrep:
Stores the number that currently has the highest frequency.

duplicates:
Stores numbers that appear more than once.

unique:
Stores numbers that appear exactly once.

nonunique:
Tracks the next available position in the unique array.


=========================================================
8. THE LOGIC-BUILDING PROCESS
=========================================================

BEFORE WRITING CODE, ASK YOURSELF:

STEP 1:
What am I looking for?

Example:
Duplicates.


STEP 2:
What information do I need to track?

Example:
The number of times a number appears.


STEP 3:
Do I need one loop or two?

One loop:
When I only need to visit every element.

Two loops:
When I need to compare the current element
with every other element.


STEP 4:
Where should the variable be declared?

Outside the loop:
When the value must survive across iterations.

Inside the outer loop:
When the value must reset for every new element.


STEP 5:
What condition decides the result?

Example:
count > 1 → duplicate.

count === 1 → unique.

count > maxcount → new frequency winner.


STEP 6:
What should happen if the condition is TRUE?

Example:
Increase count.
Store a number.
Update the winner.

STEP 7:
What happens if the condition is FALSE?

Usually:
Do nothing.
Continue the loop.


=========================================================
9. BIGGEST LESSON FROM DAY 6
=========================================================

A LOOP DOES NOT THINK.

A LOOP JUST REPEATS.

A CONDITION DOES NOT REPEAT.

A CONDITION MAKES A DECISION.

A VARIABLE REMEMBERS.

For example:

Loop:
"Check the next number."

Condition:
"Is it equal to 10?"

Variable:
"Remember how many 10s I have found."


When we combine:

LOOP + CONDITION + VARIABLE

We can solve problems such as:

- Counting numbers
- Finding duplicates
- Finding unique elements
- Finding maximum frequency
- Searching for values
- Comparing elements
- Tracking results

*/
/*
        DAY 7 – JAVASCRIPT LOGIC BUILDING
        TOPIC: ARRAY MANIPULATION WITHOUT SHORTCUTS

IMPORTANT CONCEPTS:
- Array indexing
- for loops
- Nested loops
- Conditions
- Temporary variables
- Two Pointers
- Write Pointer
- In-place manipulation
- Stable partitioning
- Time and Space Complexity

EXERCISE 1: REVERSE AN ARRAY

INPUT:
[10, 20, 30, 40, 50]

EXPECTED OUTPUT:
[50, 40, 30, 20, 10]

SOLUTION 1: USING A NEW ARRAY

const numbers = [10, 20, 30, 40, 50];

let reverse = [];

for (let i = numbers.length - 1; i >= 0; i--) {
    reverse.push(numbers[i]);
}

console.log(reverse);

LOGIC EXPLANATION:

1. numbers.length gives the total number of elements.
2. numbers.length - 1 gives the last index.
3. i-- moves the loop backwards.
4. numbers[i] accesses each element.
5. push() inserts the element into the new array.

DRY RUN:

i = 4 -> 50
i = 3 -> 40
i = 2 -> 30
i = 1 -> 20
i = 0 -> 10

FINAL OUTPUT:
[50, 40, 30, 20, 10]

COMPLEXITY:
Time: O(n)
Space: O(n)

WHY?
We create another array containing n elements.


SOLUTION 2: USING TWO POINTERS

const numbers = [10, 20, 30, 40, 50];

for (
    let left = 0, right = numbers.length - 1;
    left < right;
    left++, right--
) {
    const temp = numbers[left];

    numbers[left] = numbers[right];

    numbers[right] = temp;
}

console.log(numbers);

LOGIC EXPLANATION:

1. left starts at index 0.
2. right starts at the last index.
3. Exchange the values at both indexes.
4. left++ moves forward.
5. right-- moves backward.
6. Stop when both pointers meet or cross.

WHY USE A TEMPORARY VARIABLE?

Suppose:

A = 10
B = 50

If we directly write A = B, the original value 10 is lost.

Therefore:

temp = A;
A = B;
B = temp;

DRY RUN:

Initial:
[10, 20, 30, 40, 50]

Swap index 0 and 4:
[50, 20, 30, 40, 10]

Swap index 1 and 3:
[50, 40, 30, 20, 10]

Index 2 meets itself. Stop.

FINAL OUTPUT:
[50, 40, 30, 20, 10]

COMPLEXITY:
Time: O(n)
Space: O(1)

DSA CONCEPT:
TWO POINTERS

IMPORTANT:
Two pointers can reduce unnecessary operations
when working with arrays.

EXERCISE 2: MOVE ALL ZEROS TO THE END

INPUT:
[0, 5, 0, 3, 8, 0, 2]

EXPECTED OUTPUT:
[5, 3, 8, 2, 0, 0, 0]

SOLUTION:

const numbers = [0, 5, 0, 3, 8, 0, 2];

let zeropos = 0;

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] !== 0) {

        numbers[zeropos] = numbers[i];

        zeropos++;
    }
}

for (let i = zeropos; i < numbers.length; i++) {

    numbers[i] = 0;
}

console.log(numbers);

LOGIC EXPLANATION:

We use two variables:

i = READER
Checks every element in the original array.

zeropos = WRITER
Tracks where the next non-zero element should be placed.

STEP 1:

Check whether the current element is non-zero.

if (numbers[i] !== 0)

STEP 2:

Move that element to the zeropos index.

numbers[zeropos] = numbers[i];

STEP 3:

Increase zeropos.

zeropos++;

STEP 4:

After moving all non-zero elements,
fill the remaining positions with zeros.

WHY DOES THIS WORK?

Non-zero elements are moved towards the beginning.

Their original order is maintained.

The remaining positions are filled with zeros.

COMPLEXITY:
Time: O(n)
Space: O(1)

DSA CONCEPT:
WRITE POINTER / IN-PLACE MANIPULATION


IMPORTANT CORRECTION:

Earlier, the condition was:

if (numbers[i] > 0)

That works only when the array contains positive
numbers and zeros.

If negative numbers are also allowed, use:

if (numbers[i] !== 0)

This ensures negative numbers are also preserved.


EXERCISE 3: SEPARATE EVEN AND ODD NUMBERS

INPUT:
[12, 7, 9, 4, 6, 3, 8, 5]

EXPECTED OUTPUT:

Even: [12, 4, 6, 8]
Odd:  [7, 9, 3, 5]

SOLUTION:

const numbers = [12, 7, 9, 4, 6, 3, 8, 5];

let even = [];
let odd = [];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] % 2 === 0) {

        even.push(numbers[i]);

    } else {

        odd.push(numbers[i]);
    }
}

console.log(even);
console.log(odd);

LOGIC EXPLANATION:

The modulus operator (%) returns the remainder
after division.

EXAMPLES:

12 % 2 = 0  -> EVEN
7 % 2 = 1   -> ODD
9 % 2 = 1   -> ODD
4 % 2 = 0   -> EVEN

CONDITION:

number % 2 === 0
Means the number is EVEN.

number % 2 !== 0
Means the number is ODD.

WHY USE TWO ARRAYS?

One array stores even numbers.

Another array stores odd numbers.

push() adds elements to the respective arrays.

COMPLEXITY:
Time: O(n)
Space: O(n)

IMPORTANT CORRECTION:

Prefer:

===

Instead of:

==

WHY?

=== checks both value and data type.

DSA CONCEPT:
ARRAY TRAVERSAL + CONDITIONAL PARTITIONING

EXERCISE 4: ROTATE AN ARRAY TO THE RIGHT

INPUT:
[10, 20, 30, 40, 50]

EXPECTED OUTPUT:
[50, 10, 20, 30, 40]

SOLUTION:

const numbers = [10, 20, 30, 40, 50];

const lastelm = numbers[numbers.length - 1];

for (let i = numbers.length - 1; i > 0; i--) {

    numbers[i] = numbers[i - 1];
}

numbers[0] = lastelm;

console.log(numbers);

LOGIC EXPLANATION:

STEP 1:

Save the last element.

const lastelm = numbers[numbers.length - 1];

Why?

Because 50 needs to move to the first position.

If we don't save it, its value will be overwritten.

STEP 2:

Start the loop from the last index.

i = numbers.length - 1

STEP 3:

Move every element one position to the right.

numbers[i] = numbers[i - 1];

STEP 4:

Continue moving backwards using i--.

STEP 5:

Place the saved last element at index 0.

numbers[0] = lastelm;

DRY RUN:

Initial:
[10, 20, 30, 40, 50]

Save 50.

Move 40:
[10, 20, 30, 40, 40]

Move 30:
[10, 20, 30, 30, 40]

Move 20:
[10, 20, 20, 30, 40]

Move 10:
[10, 10, 20, 30, 40]

Insert saved 50:
[50, 10, 20, 30, 40]

FINAL OUTPUT:
[50, 10, 20, 30, 40]

COMPLEXITY:
Time: O(n)
Space: O(1)

IMPORTANT:
When shifting elements towards the RIGHT,
traverse backwards.

WHY?

Otherwise, you may overwrite elements
before they have been moved.

DSA CONCEPT:
IN-PLACE ARRAY SHIFTING


EXERCISE 5: MOVE NEGATIVE NUMBERS TO THE BEGINNING

INPUT:
[5, -2, 8, -7, 3, -1, 9, -4]

EXPECTED OUTPUT:
[-2, -7, -1, -4, 5, 8, 3, 9]

SOLUTION:

const numbers = [5, -2, 8, -7, 3, -1, 9, -4];

let negative = 0;

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] < 0) {

        let currentneg = numbers[i];

        for (let j = i; j > negative; j--) {

            numbers[j] = numbers[j - 1];
        }

        numbers[negative] = currentneg;

        negative++;
    }
}

console.log(numbers);

LOGIC EXPLANATION:

We use two loops.

OUTER LOOP:
Finds negative numbers.

INNER LOOP:
Creates space at the beginning by shifting
existing elements one position to the right.

UNDERSTANDING THE VARIABLES:

i = Checks every element.

negative = Tracks the next available position
           for a negative number.

currentneg = Temporarily stores the negative
             number before shifting elements.

STEP-BY-STEP:

1. Find a negative number.
2. Store it in currentneg.
3. Shift existing elements towards the right.
4. Place the negative number at the negative index.
5. Increase negative.
6. Continue checking the array.

WHY USE A TEMPORARY VARIABLE?

Because shifting elements can overwrite the
negative number we want to move.

The temporary variable protects its value.

WHAT IS STABLE PARTITIONING?

Original negative numbers:
[-2, -7, -1, -4]

Final negative numbers:
[-2, -7, -1, -4]

Original positive numbers:
[5, 8, 3, 9]

Final positive numbers:
[5, 8, 3, 9]

Both groups maintain their original order.

This is called STABLE PARTITIONING.

COMPLEXITY:

Time: O(n²) worst case.
Space: O(1) auxiliary space.

WHY O(n²)?

The outer loop checks every element.

The inner loop may shift multiple elements.

In the worst case, the total number of shifts
can grow proportionally to n squared.

DSA CONCEPT:
STABLE PARTITIONING + NESTED LOOPS

IMPORTANT JAVASCRIPT CONCEPTS FROM DAY 7

1. ARRAY LENGTH

numbers.length

Returns the total number of elements.

2. LAST INDEX

numbers.length - 1

Remember:
Array indexing starts from 0.

3. PUSH()

array.push(value)

Adds an element at the end.

4. MODULUS (%)

number % 2

Returns the remainder after division.

5. TEMPORARY VARIABLE

Used to preserve a value before overwriting it.

6. INCREMENT (i++)

Increases a variable by 1.

7. DECREMENT (i--)

Decreases a variable by 1.

8. NESTED LOOPS

A loop inside another loop.

Outer loop:
Controls the main iteration.

Inner loop:
Performs additional operations for each
relevant outer-loop iteration.

9. TWO POINTERS

Two indexes move through an array,
usually from opposite directions.

10. WRITE POINTER

Tracks where the next qualifying element
should be placed.

11. IN-PLACE MANIPULATION

Modifies the original array without creating
another array.

12. STABLE PARTITIONING

Separates elements into groups while
maintaining their original relative order.


TIME AND SPACE COMPLEXITY SUMMARY

EXERCISE 1:
Reverse using a new array:
Time  = O(n)
Space = O(n)

Reverse using two pointers:
Time  = O(n)
Space = O(1)

EXERCISE 2:
Move zeros:
Time  = O(n)
Space = O(1)

EXERCISE 3:
Separate even and odd:
Time  = O(n)
Space = O(n)

EXERCISE 4:
Rotate right by one position:
Time  = O(n)
Space = O(1)

EXERCISE 5:
Move negatives to beginning:
Time  = O(n²) worst case
Space = O(1) auxiliary space


DAY 7 – WHAT I LEARNED

1. How to traverse an array forwards and backwards.

2. How to exchange two values using a temporary variable.

3. How to use two pointers.

4. How to use a reader and writer pointer.

5. How to manipulate an existing array without
   creating another array.

6. How to use nested loops to shift elements.

7. Why traversal direction matters when shifting
   array elements.

8. How to maintain the original order of elements.

9. How to identify time and space complexity.

10. How to approach an unfamiliar problem by
    breaking it into smaller logical steps.


IMPORTANT LESSON

Writing code that produces the correct output
is only the first step.

A good developer should also understand:

- WHY the code works.
- HOW each loop executes.
- WHAT happens to every array element.
- WHETHER any data gets overwritten.
- HOW much time and memory the solution requires.

*/
// 
/*
       JAVASCRIPT LOGIC BUILDING - DAY 8

PROBLEM 1: FIND DUPLICATE ELEMENTS
*/
const numbers1 = [10, 20, 30, 10, 40, 20, 50, 30];

let doublenum = [];
let doubleindex = 0;

// OUTER LOOP: Selects one element at a time.
for (let i = 0; i < numbers1.length; i++) {

    let duplicate = false;

    // INNER LOOP: Checks whether the current number
    // has appeared anywhere before its current position.

    for (let j = 0; j < i; j++) {

        if (numbers1[i] === numbers1[j]) {
            duplicate = true;
            break;
        }
    }

    // If the number is a duplicate, check whether
    // we have already stored that duplicate.

    if (duplicate) {

        let alreadyadded = false;

        for (let k = 0; k < doubleindex; k++) {

            if (doublenum[k] === numbers1[i]) {
                alreadyadded = true;
                break;
            }
        }

        // Store the duplicate only once.

        if (!alreadyadded) {
            doublenum[doubleindex] = numbers1[i];
            doubleindex++;
        }
    }
}

console.log(doublenum);

// OUTPUT: [10, 20, 30]


/*
SIMPLE EXPLANATION:

i = Selects the current number.
j = Checks previous numbers.
k = Checks whether the duplicate is already stored.

duplicate = Remembers whether a number appeared before.
alreadyadded = Prevents storing the same duplicate twice.

break = Stops the current loop when a match is found.

PROBLEM 2: REMOVE DUPLICATES WITHOUT FILTER()
*/

const numbers2 = [10, 20, 30, 10, 40, 20, 50, 30];

let seen = {};
let unique = [];
let index = 0;

for (let i = 0; i < numbers2.length; i++) {

    let nums = numbers2[i];

    // Check whether the number has already been seen.

    if (!seen[nums]) {

        // If it is new, store it in the unique array.
        unique[index++] = nums;

        // Remember that we have seen this number.
        seen[nums] = true;
    }
}

console.log(unique);

// OUTPUT: [10, 20, 30, 40, 50]


/*
SIMPLE EXPLANATION:

seen = {} is an empty object.

Think of it as a register that remembers numbers.

seen[10] = true means 10 has already appeared.

!seen[nums] means the number has not been recorded yet.

index++ inserts the number and then increases the index.

IMPORTANT:

Object lookup helps avoid checking every previous
element using another loop.

PROBLEM 3: FIND THE SECOND-LARGEST NUMBER
*/

const numbers3 = [100, 25, 100, 75, 90, 75, 60];

let largest = -Infinity;
let secondlargest = -Infinity;

for (let i = 0; i < numbers3.length; i++) {

    const current = numbers3[i];

    // CONDITION 1:
    // If current number is greater than largest,
    // previous largest becomes second largest.

    if (current > largest) {

        secondlargest = largest;
        largest = current;

    }

    // CONDITION 2:
    // Current number must be smaller than largest
    // but greater than secondlargest.

    else if (current < largest && current > secondlargest) {

        secondlargest = current;
    }
}

console.log("Largest:", largest);
console.log("Second Largest:", secondlargest);

// OUTPUT:
// Largest: 100
// Second Largest: 90


/*
SIMPLE EXPLANATION:

largest = Stores the biggest number found so far.

secondlargest = Stores the second-biggest DISTINCT number.

Why -Infinity?

Because every normal number is greater than -Infinity.

Example:

largest = 100
secondlargest = 90

New number = 120

Now:
secondlargest = 100
largest = 120

IMPORTANT:

Use current < largest to prevent duplicate largest
numbers from becoming the second largest.

If no second distinct number exists, the result
remains -Infinity. You can handle this separately.

PROBLEM 4: FIND MISSING NUMBERS
*/

const numbers4 = [1, 2, 4, 6, 7, 10];

const missing = [];
let missingindex = 0;

// OUTER LOOP:
// Selects two neighbouring elements.

for (let i = 0; i < numbers4.length - 1; i++) {

    const current = numbers4[i];
    const next = numbers4[i + 1];

    // INNER LOOP:
    // Checks numbers between current and next.

    for (let num = current + 1; num < next; num++) {

        missing[missingindex++] = num;
    }
}

console.log(missing);

// OUTPUT: [3, 5, 8, 9]


/*
SIMPLE EXPLANATION:

current = Current array element.
next = Next array element.

Example:

current = 4
next = 6

Start num = 4 + 1 = 5

Check:
5 < 6 = TRUE

Therefore, 5 is missing.

Next:
6 < 6 = FALSE

Loop stops.

IMPORTANT:

This approach assumes the array is sorted
and contains distinct numbers.

We only find missing numbers between the
first and last elements.

PROBLEM 5: FREQUENCY COUNTER
*/

const numbers5 = [10, 20, 10, 30, 20, 10, 40, 30, 30];

let visited = [];

// OUTER LOOP:
// Selects each number one by one.

for (let i = 0; i < numbers5.length; i++) {

    // If this position was already counted,
    // skip it and move to the next position.

    if (visited[i] === true) {
        continue;
    }

    // Current number is counted once.
    let count = 1;

    // INNER LOOP:
    // Searches for the same number in the remaining array.

    for (let j = i + 1; j < numbers5.length; j++) {

        if (numbers5[i] === numbers5[j]) {

            count++;

            // Remember that this position was counted.
            visited[j] = true;
        }
    }

    // Singular/plural handling.
    const label = count === 1 ? "time" : "times";

    console.log(`${numbers5[i]} appears ${count} ${label}`);
}

/*
OUTPUT:

10 appears 3 times
20 appears 2 times
30 appears 3 times
40 appears 1 time


SIMPLE EXPLANATION:

visited = Remembers which array positions
have already been counted.

count = Counts how many times a number appears.

j = Starts at i + 1 because the current number
has already been counted once.

continue = Skips an already-counted position.

break = Completely exits the current loop.


IMPORTANT CONCEPTS LEARNED IN DAY 8

1. OUTER LOOP:
   Selects the current element.

2. INNER LOOP:
   Compares the current element with other elements.

3. BOOLEAN FLAG:
   Stores true or false to remember a condition.

4. BREAK:
   Stops the current loop immediately.

5. CONTINUE:
   Skips the current iteration and moves forward.

6. OBJECT LOOKUP:
   Remembers previously encountered values.

7. INDEX++:
   Inserts an element and increases the index.

8. VARIABLE REASSIGNMENT:
   Updates largest and second-largest values.

9. VISITED ARRAY:
   Prevents processing the same position repeatedly.

10. ADJACENT COMPARISON:
    Compares neighbouring elements to find gaps.


MAIN LESSON:

A loop selects an element.
A condition makes a decision.
A variable remembers information.
An inner loop performs comparisons.
An array stores the results.

Don't memorise the code.
Understand what each variable is remembering
and why each loop is running.

====================================================
*/
// 
// DAY 9: REMOVE DUPLICATES FROM AN ARRAY

// 1. Using a separate array (unique[]).
// 2. Without a separate array (in-place modification).
//
// Both approaches use nested loops, conditions,
// boolean variables and comparison operators.

// APPROACH 1: USING A SEPARATE ARRAY

const numbers = [10, 20, 10, 30, 20, 40];

let unique = [];

// WHY unique[]?
// We need a separate array to collect only unique numbers.
// It also remembers which numbers we have already found.

for (let i = 0; i < numbers.length; i++) {

    // OUTER LOOP:
    // Picks one number at a time from the original array.

    let duplicate = false;

    // WHY false?
    // Initially, we assume the current number is unique.
    // If we find a match, we change it to true.

    for (let j = 0; j < unique.length; j++) {

        // INNER LOOP:
        // Checks the current number against every number
        // already stored inside the unique array.

        if (numbers[i] === unique[j]) {

            // If both numbers are equal,
            // we have found a duplicate.

            duplicate = true;

            // WHY break?
            // We already found the duplicate.
            // There is no reason to continue checking.

            break;
        }
    }

    if (!duplicate) {

        // If duplicate is false, !duplicate becomes true.
        // This means the number is not already present.

        unique.push(numbers[i]);

        // Add the new unique number to the unique array.
    }
}

console.log(unique);

// OUTPUT:
// [10, 20, 30, 40]


// HOW APPROACH 1 WORKS

// Original array: [10, 20, 10, 30, 20, 40]
//
// Step 1: Pick 10.
//         unique is empty.
//         Add 10.
//
// Step 2: Pick 20.
//         Compare with 10.
//         Not equal. Add 20.
//
// Step 3: Pick 10.
//         Compare with 10.
//         Equal. Duplicate found. Skip.
//
// Step 4: Pick 30.
//         Compare with 10 and 20.
//         No match. Add 30.
//
// Step 5: Pick 20.
//         Match found. Skip.
//
// Step 6: Pick 40.
//         No match. Add 40.
//
// FINAL unique ARRAY:
// [10, 20, 30, 40]


// APPROACH 2: WITHOUT A SEPARATE ARRAY
// IN-PLACE ARRAY MODIFICATION

const numbers2 = [10, 20, 10, 30, 20, 40, 30];

let index = 0;

// WHY index?
// index is our writing pointer.
//
// It tells us where the next unique number should go.
// It also tracks how many unique numbers we have found.
//
// Initially index = 0 because we haven't found
// any unique numbers yet.

for (let i = 0; i < numbers2.length; i++) {

    // OUTER LOOP:
    // Reads each number from the original array.

    let duplicate = false;

    // Assume the current number is unique.
    // Change to true if a duplicate is found.

    for (let j = 0; j < index; j++) {

        // INNER LOOP:
        // Checks the current number against
        // previously collected unique numbers.
        //
        // WHY index instead of numbers2.length?
        // Because only the first 'index' positions
        // contain the unique numbers collected so far.
        //
        // We don't need to check the remaining positions.

        if (numbers2[i] === numbers2[j]) {

            // Current number already exists.
            // It is a duplicate.

            duplicate = true;

            // Stop searching because a match was found.

            break;
        }
    }

    if (!duplicate) {

        // If no duplicate is found,
        // store the current number at the write position.

        numbers2[index] = numbers2[i];

        // WHY index instead of i?
        // Because duplicates are skipped.
        // So the next unique number must occupy
        // the next available position.

        index++;

        // Increase the writing pointer.
        // We have collected one more unique number.
    }
}

// REMOVE EXTRA ELEMENTS:

numbers2.length = index;

// WHY?
// We have moved all unique numbers to the beginning.
// Old duplicate values may still exist at the end.
//
// Setting the array length to index removes those
// unnecessary remaining elements.

console.log(numbers2);

// OUTPUT:
// [10, 20, 30, 40]


// UNDERSTANDING THE THREE POINTERS

// APPROACH 1:
//
// i = Reads numbers from the original array.
// j = Searches inside the unique array.
//
// APPROACH 2:
//
// i = Reads numbers from the original array.
// j = Searches previously collected unique numbers.
// index = Writes unique numbers into the original array.
//
// REMEMBER:
//
// i moves forward in every outer loop iteration.
//
// j moves forward while searching.
//
// index moves forward ONLY when a unique number
// is successfully stored.


// DIFFERENCE BETWEEN BOTH APPROACHES

// APPROACH 1:
// Uses an additional unique[] array.
// Easier to understand and implement.
// Original array remains unchanged.
// Requires extra memory.
//
// APPROACH 2:
// Does not create another array.
// Modifies the original array directly.
// Uses index as a writing pointer.
// Requires less extra memory.
//
// BOTH:
// Use nested loops.
// Use if conditions.
// Use a boolean variable.
// Use break when a duplicate is found.
// Preserve the original order of unique numbers.


// DAY 9: IMPORTANT CONCEPTS LEARNED

// 1. NESTED LOOPS
//    One loop works inside another loop.
//
// 2. BOOLEAN TRACKING
//    true and false help us remember a condition.
//
// 3. DUPLICATE DETECTION
//    Compare the current element with previous elements.
//
// 4. BREAK
//    Stops a loop immediately when the required
//    condition is satisfied.
//
// 5. ARRAY PUSH
//    Adds an element to the end of an array.
//
// 6. IN-PLACE MODIFICATION
//    Changes the original array without creating
//    another array.
//
// 7. READ AND WRITE POINTERS
//    One pointer reads elements while another
//    determines where to store the result.
//
// 8. ARRAY LENGTH
//    Changing array.length can remove elements
//    from the end of an array.
// DAY 10: FIND NON-REPEATING ELEMENTS

// PROBLEM 1: Find the FIRST non-repeating element.

// const numbers = [10, 20, 30, 20, 10, 40, 50];

// OUTPUT: 30


// PROBLEM 2: Find ALL non-repeating elements.

const numbers = [1, 2, 3, 4, 2, 1, 5, 3, 6, 4];

// OUTPUT:
// 5
// 6


// STEP 1: OUTER LOOP
// The outer loop selects one element at a time.
// i represents the index of the selected element.

for (let i = 0; i < numbers.length; i++) {

    // STEP 2: INITIALIZE COUNTER

    // Start count at 1 because the selected element
    // is already present once in the array.

    let count = 1;


    // STEP 3: INNER LOOP

    // The inner loop compares the selected element
    // with every element in the array.

    for (let j = 0; j < numbers.length; j++) {

        // STEP 4: COMPARE ELEMENTS

        // i !== j means:
        // Do not compare an element with itself.

        // numbers[i] === numbers[j] means:
        // Check whether both elements have the same value.

        if (i !== j && numbers[i] === numbers[j]) {

            // If another matching element is found,
            // increase the counter by 1.

            count++;
        }
    }

    // STEP 5: CHECK THE FREQUENCY

    // If count is still 1, it means the selected
    // element appeared only once in the entire array.

    if (count === 1) {

        // Print the non-repeating element.

        console.log(numbers[i]);

        // For PROBLEM 1 (first unique element):
        // Add break here to stop the outer loop
        // after finding the first unique element.

        // For PROBLEM 2 (all unique elements):
        // Do NOT use break.
        // Let the outer loop continue checking.
    }
}


// IMPORTANT CONCEPTS LEARNED

// 1. OUTER LOOP:
//    Selects one element at a time.

// 2. INNER LOOP:
//    Checks the selected element against the
//    entire array.

// 3. COUNT = 1:
//    The selected element is already counted once.

// 4. COUNT++:
//    Increases the count whenever a duplicate is found.

// 5. i !== j:
//    Prevents comparing an element with itself.

// 6. COUNT === 1:
//    Identifies an element that appears exactly once.

// 7. BREAK:
//    Stops the loop when the first unique element is found.

// 8. WITHOUT BREAK:
//    Continues searching and prints all unique elements.

// 9. WHY DECLARE COUNT INSIDE THE OUTER LOOP?
//    Every new element needs a fresh counter.
//    If count is declared outside, previous counts
//    will carry over and produce incorrect results.

// MOST IMPORTANT LOGIC

// OUTER LOOP = SELECT
// INNER LOOP = COMPARE
// COUNT = COUNT OCCURRENCES
// CONDITION = IDENTIFY UNIQUE ELEMENT
// BREAK = STOP AFTER FIRST UNIQUE ELEMENT
// NO BREAK = FIND ALL UNIQUE ELEMENTS


// DAY 11: FINDING PAIRS IN AN ARRAY

// 1. WHAT DID WE LEARN?
// - How to find two numbers whose sum equals a target.
// - How nested loops work together.
// - How to compare two different array elements.
// - How to avoid checking the same pair twice.
// - How duplicate values at different indexes work.
// - How to store pairs inside another array.

// 2. PRACTICAL EXAMPLE
const numbers = [5, 10, 5, 15, 10, 20, 0];
const target = 20;
const result = [];

// OUTER LOOP
// i represents the current element.
// It moves through the entire array.

for (let i = 0; i < numbers.length; i++) {

    // INNER LOOP
    // j starts from i + 1.
    // It checks the elements AFTER the current element.
    // This prevents checking the same pair twice
    // and prevents an element from pairing with itself.

    for (let j = i + 1; j < numbers.length; j++) {

        // Add the current element and the next element.
        const sum = numbers[i] + numbers[j];

        // Check whether their sum equals the target.
        if (sum === target) {

            // If the condition is true,
            // store both numbers inside the result array.
            result.push([numbers[i], numbers[j]]);
        }
    }
}

console.log(result);

// OUTPUT:
//
// [
//   [5, 15],
//   [10, 10],
//   [5, 15],
//   [20, 0]
// ]

// 3. HOW NESTED LOOPS WORK
// Imagine this array:
// [2, 4, 6, 8]
// i = 0 → Current element = 2
// j = 1 → Compare 2 with 4
// j = 2 → Compare 2 with 6
// j = 3 → Compare 2 with 8

// Outer loop finishes its first round.
// i = 1 → Current element = 4
// j = 2 → Compare 4 with 6
// j = 3 → Compare 4 with 8

// i = 2 → Current element = 6
// j = 3 → Compare 6 with 8

// i = 3 → Current element = 8
// No elements remain after it.

// IMPORTANT:
// The inner loop completes all its iterations
// before the outer loop moves to its next iteration.

// 4. WHY j = i + 1?
// Suppose:
// [2, 4, 6]
// If j starts from 0:
// 2 + 4
// 2 + 6
// 4 + 2  <-- Same pair again!
// 4 + 6
// 6 + 2  <-- Same pair again!
// 6 + 4  <-- Same pair again!

// Starting j from i + 1:
// 2 + 4
// 2 + 6
// 4 + 6
// No repeated pair comparisons.
// ALSO:
// If the array contains two separate 6s,
// they can still form a valid pair.
// [6, 6] is allowed because they have different indexes.


// 5. IMPORTANT CONCEPTS
// VALUE vs INDEX:
// Value = Actual number stored in the array.
// Index = Position of that number.
// Example:
// [5, 10, 5, 15]
// Index 0 = 5
// Index 1 = 10
// Index 2 = 5
// Index 3 = 15

// Both 5s have the same VALUE but different INDEXES.
// Therefore, both can form separate pairs with 15.

// 6. COMPLEXITY
// Time Complexity: O(n²)
// Why?
// For every element, the inner loop checks
// the remaining elements.
// Space Complexity: O(n²) in the worst case.
// Why?
// The result array can store a large number of pairs.

// 7. DAY 11 TAKEAWAYS
// 1. Outer loop selects the current element.
// 2. Inner loop compares it with following elements.
// 3. i + 1 avoids repeated pair comparisons.
// 4. if checks whether the target condition is satisfied.
// 5. push() stores valid pairs.
// 6. Duplicate values at different indexes are allowed.
// 7. Zero can also participate in a valid pair.


// DAY 12: TWO POINTER TECHNIQUE

// 1. WHAT IS TWO POINTER?
// Two Pointer means using two variables to track
// two different positions (indexes) in an array.

// WHY DO WE USE IT?
// - Reduce unnecessary nested loops.
// - Solve array problems efficiently.
// - Avoid creating extra arrays when possible.
// - Improve time and space complexity.

// IMPORTANT:
// Both pointers have different jobs depending on the problem.

// 2. EXERCISE 1: MOVE ALL ZEROS TO THE END

const numbers1 = [0, 5, 0, 10, 20, 0, 30];
let left1 = 0;
for (let right1 = 0; right1 < numbers1.length; right1++) {
if (numbers1[right1] !== 0) {
let current = numbers1[left1];
numbers1[left1] = numbers1[right1];
numbers1[right1] = current;
left1++;
}
}
// OUTPUT: [5, 10, 20, 30, 0, 0, 0]

// HOW IT WORKS:
// right1 = Searches every element in the array.
// left1 = Tracks where the next non-zero number belongs.
//
// STEP 1: right finds a number.
// STEP 2: If the number is zero, skip it.
// STEP 3: If the number is non-zero, swap it with left.
// STEP 4: Increase left to track the next available position.

// WHY DOES IT WORK?
// Because left only moves when a non-zero number is found.
// This keeps all non-zero numbers in their original order.

// PATTERN: FAST AND SLOW POINTERS.

// 3. EXERCISE 2: REVERSE AN ARRAY

const numbers2 = [10, 20, 30, 40, 50, 60];
let left2 = 0;
let right2 = numbers2.length - 1;
while (left2 < right2) {

    let current = numbers2[left2];

    numbers2[left2] = numbers2[right2];
    numbers2[right2] = current;

    left2++;
    right2--;
}
// OUTPUT: [60, 50, 40, 30, 20, 10]

// HOW IT WORKS:

// left2 = Starts at the first index.
// right2 = Starts at the last index.

// STEP 1: Store the left element temporarily.
// STEP 2: Put the right element in the left position.
// STEP 3: Put the saved element in the right position.
// STEP 4: Move left forward.
// STEP 5: Move right backward.

// WHY left < right?
// Because we only need to swap until both pointers
// meet or cross each other.

// PATTERN: OPPOSITE DIRECTION POINTERS.

// 4. EXERCISE 3: PALINDROME CHECK

const numbers3 = [10, 20, 30, 20, 10];
let left3 = 0;
let right3 = numbers3.length - 1;
let palindrome = true;
while (left3 < right3) {

    if (numbers3[left3] !== numbers3[right3]) {

        palindrome = false;
        break;
    }

    left3++;
    right3--;
}

console.log(palindrome ? "Palindrome" : "Not a Palindrome");
// OUTPUT: Palindrome

// HOW IT WORKS:

// STEP 1: Initially assume the array is a palindrome.
// STEP 2: Compare the first and last elements.
// STEP 3: If they don't match, change palindrome to false.
// STEP 4: Use break to stop checking because one mismatch
//         is enough to prove it is not a palindrome.
// STEP 5: If they match, move both pointers inward.
// STEP 6: If all pairs match, palindrome remains true.

// IMPORTANT:
// We use !== to check whether two elements are different.

// DEBUGGING LESSON:
// If a mismatch happens, palindrome must become false, not true.

// PATTERN: OPPOSITE DIRECTION POINTERS.

// 5. EXERCISE 4: TWO SUM IN A SORTED ARRAY

const numbers4 = [2, 4, 6, 8, 10, 12];
const target = 14;
let left4 = 0;
let right4 = numbers4.length - 1;
let result = [];
while (left4 < right4) {

    let sum = numbers4[left4] + numbers4[right4];

    if (sum === target) {

        result.push([numbers4[left4], numbers4[right4]]);

        left4++;
        right4--;

    } else if (sum < target) {

        left4++;

    } else {

        right4--;
    }
}

console.log(result);

// OUTPUT:
// [
//   [2, 12],
//   [4, 10],
//   [6, 8]
// ]

// HOW IT WORKS:

// STEP 1: Start left at the beginning.
// STEP 2: Start right at the end.
// STEP 3: Add both numbers.

// CONDITION 1: sum === target
// We found the required pair.
// Store the pair and move both pointers inward.

// CONDITION 2: sum < target
// The sum is too small.
// Move left forward to find a bigger number.

// CONDITION 3: sum > target
// The sum is too big.
// Move right backward to find a smaller number.

// WHY DOES THIS WORK?
// Because the array is SORTED in ascending order.

// IMPORTANT:
// Two-pointer movement depends on the problem.
// Never move pointers randomly.

// 6. IMPORTANT CONCEPTS LEARNED TODAY

// 1. left and right are variables that store array indexes.
//
// 2. Swapping means exchanging the values of two positions.
//
// 3. A temporary variable helps us avoid losing a value.
//
// 4. break immediately stops a loop.
//
// 5. A boolean variable stores true or false.
//
// 6. !== checks whether two values are different.
//
// 7. A sorted array allows us to make decisions about
//    which pointer should move in the Two Sum problem.
//
// 8. Dry running means manually tracing how variables
//    and conditions change during each loop iteration.
//
// 9. Edge cases are special inputs used to test our logic.

// 7. TIME AND SPACE COMPLEXITY

// MOVE ZEROS:
// Time: O(n)
// Extra Space: O(1)
//
// REVERSE ARRAY:
// Time: O(n)
// Extra Space: O(1)
//
// PALINDROME:
// Time: O(n)
// Extra Space: O(1)
//
// TWO SUM (SORTED ARRAY):
// Time: O(n)
// Extra Space: O(n) for the result array in our implementation.
//
// NOTE:
// O(1) means constant extra space.
// O(n) means space grows with the input size.

// 8. FINAL DAY 12 TAKEAWAY

// Two Pointer is a technique, not a fixed formula.

// Sometimes:
// - Both pointers start at opposite ends.

// Sometimes:
// - Both pointers start at the beginning.
// The important thing is understanding:
// 1. WHERE should each pointer start?
// 2. WHAT is each pointer tracking?
// 3. WHEN should a pointer move?
// 4. WHEN should the loop stop?

// DON'T MEMORISE THE CODE.
// UNDERSTAND THE MOVEMENT OF POINTERS.

// DAY 13: LOGIC BUILDING – FREQUENCY COUNTER

// 1. WHAT IS A FREQUENCY COUNTER?
// Frequency Counter means counting how many times each element appears in an array.
// Example:
// [2, 3, 2, 4, 3, 2, 5]
// Output:
// { 2: 3, 3: 2, 4: 1, 5: 1 }

// WHY DO WE USE IT?
// - To count duplicate elements.
// - To find repeating elements.
// - To find non-repeating elements.
// - To compare occurrences.
// - To avoid unnecessary nested loops.

// An object {} can store elements as keys and their frequencies as values.

// 2. BASIC FREQUENCY COUNTER

const numbers = [2, 3, 2, 4, 3, 2, 5];

let frequency = {};

for (let i = 0; i < numbers.length; i++) {

    let count = numbers[i];

    if (frequency[count]) {
        frequency[count]++;
    } else {
        frequency[count] = 1;
    }
}

console.log(frequency);

// OUTPUT:
// { 2: 3, 3: 2, 4: 1, 5: 1 }

// HOW DOES IT WORK?
// frequency[count] checks whether the number already exists as a property in the object.

// If it exists: Increase its frequency by 1.
// If it doesn't exist: Create the property and assign 1.

// Example:
// First 2 appears  -> frequency[2] = 1
// Second 2 appears -> frequency[2] = 2
// Third 2 appears  -> frequency[2] = 3

// 3. NESTED LOOP VS FREQUENCY COUNTER

// NESTED LOOP APPROACH:
// - Outer loop selects an element.
// - Inner loop compares it with every element.
// - Counts how many times it appears.
// - Time complexity: O(n²).

// FREQUENCY COUNTER APPROACH:
// - Use one loop to count occurrences.
// - Use an object to store frequencies.
// - Object property lookup is O(1) on average.
// - Time complexity: O(n).

// WHY IS IT BETTER?
// It avoids repeatedly comparing every element with every other element.

// 4. FIND FIRST NON-REPEATING ELEMENT

const arr1 = [4, 5, 1, 2, 1, 4, 5, 3];

let freq1 = {};

// STEP 1: Count frequencies.

for (let i = 0; i < arr1.length; i++) {

    let num = arr1[i];

    if (freq1[num]) {
        freq1[num]++;
    } else {
        freq1[num] = 1;
    }
}

// STEP 2: Find the first number with frequency 1.

for (let i = 0; i < arr1.length; i++) {

    if (freq1[arr1[i]] === 1) {
        console.log(arr1[i]);
        break;
    }
}

// OUTPUT: 2

// LOGIC:
// First count every element.
// Then check which element appeared exactly once.
// break stops the loop after finding the first answer.

// TIME: O(n)
// SPACE: O(k)

// 5. FIND FIRST REPEATING ELEMENT

const arr2 = [10, 20, 30, 20, 40, 10];

let freq2 = {};
let firstRepeat;

for (let i = 0; i < arr2.length; i++) {

    let num = arr2[i];

    if (freq2[num]) {

        firstRepeat = num;
        break;

    } else {

        freq2[num] = 1;

    }
}

console.log(firstRepeat);

// OUTPUT: 20

// LOGIC:
// - Check whether the current number already exists.
// - If yes, it is repeating.
// - Store that number.
// - break stops the loop immediately.
// - Otherwise, store the number in the object.
//
// IMPORTANT:
// This finds the first repeated value encountered while traversing from left to right.

// TIME: O(n)
// SPACE: O(k)

// 6. FIND SECOND MOST FREQUENT ELEMENT

const arr3 = [2, 3, 2, 4, 3, 2, 5, 4, 4];

let freq3 = {};

// STEP 1: Count frequencies.

for (let i = 0; i < arr3.length; i++) {

    let num = arr3[i];

    if (freq3[num]) {
        freq3[num]++;
    } else {
        freq3[num] = 1;
    }
}

// STEP 2: Find highest and second-highest
// DISTINCT frequencies.

let highest = 0;
let secondHighest = 0;
let secondRepeat;

for (let key in freq3) {

    if (freq3[key] > highest) {

        secondHighest = highest;
        highest = freq3[key];

        secondRepeat = undefined;

    } else if (
        freq3[key] > secondHighest &&
        freq3[key] < highest
    ) {

        secondHighest = freq3[key];
        secondRepeat = key;

    }
}

console.log(Number(secondRepeat));

// FREQUENCY OBJECT:
// {
//     2: 3,
//     3: 2,
//     4: 3,
//     5: 1
// }
//
// OUTPUT: 3
//
// LOGIC:
// - First count all elements.
// - highest stores the highest frequency.
// - secondHighest stores the second-highest
//   DISTINCT frequency.
// - Compare every frequency using for...in.
//
// IMPORTANT:
// If multiple numbers have the second-highest frequency, this solution returns the first one encountered in the object.

// TIME: O(n + k), effectively O(n).
// SPACE: O(k).

// 7. IMPORTANT JAVASCRIPT CONCEPTS

// OBJECT:
// {} creates an empty object.

// DYNAMIC PROPERTY:
// frequency[count] creates or accesses a property using the value stored inside count.

// INCREMENT:
// frequency[count]++ increases the stored value by 1.

// CONDITIONAL:
// if (frequency[count]) checks whether the property currently has a truthy value.

// STRICT EQUALITY:
// === checks both value and type.

// ARRAY PUSH:
// unique.push(count) adds an element to an array.

// BREAK:
// break immediately stops the current loop.

// FOR...IN:
// for (let key in frequency)
// loops through the enumerable keys of an object.

// OBJECT KEY:
// Object keys are strings (or symbols).
// Number keys are converted to strings when stored.


// 8. IMPORTANT DIFFERENCES

// FIRST NON-REPEATING:
// Find the first element whose total frequency is 1.

// FIRST REPEATING:
// Find the first element encountered whose value has already appeared earlier in the traversal.

// MOST FREQUENT:
// Find the element having the highest frequency.

// SECOND MOST FREQUENT:
// Find the element having the second-highest DISTINCT frequency.


// 9. TIME AND SPACE COMPLEXITY

// n = total number of elements.
// k = number of unique elements.
//
// Single-loop frequency counter:
// Time: O(n)
// Space: O(k)
//
// Two-pass frequency counter:
// Time: O(n + n) = O(n)
// Space: O(k)
//
// Nested-loop frequency counter:
// Time: O(n²)
// Space: O(k)
//
// WHY O(k) SPACE?
// Because the object stores one property
// for each unique element.


// 10. DAY 13 KEY TAKEAWAYS

// 1. An object can work as a frequency counter.
// 2. Count occurrences using one loop.
// 3. Check existing properties before incrementing.
// 4. Use frequency === 1 for non-repeating elements.
// 5. Use an existing-property check for repeating elements.
// 6. Use break when you only need the first answer.
// 7. Use two passes when counting must happen before searching.
// 8. Use for...in to iterate through object keys.
// 9. Separate counting logic from comparison logic.
// 10. Avoid unnecessary nested loops.

// MOST IMPORTANT LESSON:

// Before writing code:
// 1. Understand the problem.
// 2. Identify the expected output.
// 3. Decide what data structure can help.
// 4. Break the problem into smaller steps.
// 5. Write the logic.
// 6. Check edge cases.
// 7. Think about time and space complexity.

// DAY 14: LOGIC BUILDING – SLIDING WINDOW

// 1. WHAT IS SLIDING WINDOW?
// Sliding Window is a technique used to solve array problems.
// It works with a continuous (consecutive) portion of an array.
// Instead of recalculating everything, we reuse the previous result.

// Example:
// [2, 4, 6, 8, 10]
// Window size (k) = 3

// Window 1: [2, 4, 6]
// Window 2:    [4, 6, 8]
// Window 3:       [6, 8, 10]

// The window slides one position at a time.

// 2. WHY DO WE USE SLIDING WINDOW?

// Without Sliding Window:
// We calculate the sum of every window from scratch.
// This can require nested loops.
// Time Complexity: O(n * k)

// With Sliding Window:
// We reuse the previous window's sum.
// Add the incoming element.
// Remove the outgoing element.
// Time Complexity: O(n)

// IMPORTANT:
// Sliding Window avoids unnecessary repeated calculations.

// 3. FIXED-SIZE SLIDING WINDOW

// Fixed-size means the window always contains k elements.

// Example:
// k = 3
// Every window must contain exactly 3 elements.

// IMPORTANT VARIABLES:
// left  = starting index of the window
// right = ending index of the window
// k     = required window size
// window = current window calculation

// Window size formula:
// right - left + 1

// Why +1?
// Because array indexes start from 0,
// but the number of elements starts counting from 1.

// 4. BASIC SLIDING WINDOW STRUCTURE

// const numbers = [2, 1, 5, 1, 3, 2];
// const k = 3;
// let left = 0;
// let window = 0;
// for (let right = 0; right < numbers.length; right++) {
//     // STEP 1: Expand the window.
//     // Add the incoming element.
//     window += numbers[right];
//     // STEP 2: Check whether window size is k.
//     if (right - left + 1 === k) {
//         // STEP 3: Perform the required calculation.
//         console.log(window);
//         // STEP 4: Remove the outgoing element.
//         window -= numbers[left];
//         // STEP 5: Move the left pointer.
//         left++;
//     }
// }

// 5. HOW SLIDING WINDOW WORKS

// Every iteration:
// 1. right moves forward automatically through the for loop.
// 2. Add numbers[right] to the current window.
// 3. Check whether window size equals k.
// 4. Perform the required calculation.
// 5. Remove numbers[left] from the window.
// 6. Move left forward.

// IMPORTANT:
// We remove the outgoing element AFTER processing the current complete window.
// This prepares the window for the next iteration.

// 6. MAXIMUM SUM OF K CONSECUTIVE ELEMENTS

// const numbers = [2, 1, 5, 1, 3, 2];
// const k = 3;
// let left = 0;
// let window = 0;
// let maxSum = -Infinity;
// let start = 0;
// for (let right = 0; right < numbers.length; right++) {
//     window += numbers[right];
//     if (right - left + 1 === k) {
//         if (window > maxSum) {
//             maxSum = window;
//             start = left;
//         }
//         window -= numbers[left];
//         left++;
//     }
// }
// console.log(maxSum);              // 9
// console.log(numbers.slice(start, start + k));
// // [5, 1, 3]
// WHY -Infinity?
// So even if all array elements are negative,the maximum sum can still be identified.
// WHY start?
// It stores the starting index of the best window.

// 7. MINIMUM SUM OF K CONSECUTIVE ELEMENTS

// const numbers = [4, 2, 1, 7, 3, 2];
// const k = 3;
// let left = 0;
// let window = 0;
// let minSum = Infinity;
// for (let right = 0; right < numbers.length; right++) {
//     window += numbers[right];
//     if (right - left + 1 === k) {
//         if (window < minSum) {
//             minSum = window;
//         }
//         window -= numbers[left];
//         left++;
//     }
// }
// console.log(minSum); // 7

// WHY Infinity?
// So even if all elements are positive,the first valid window can become the minimum.

// Difference from maximum sum:
// Maximum: window > maxSum
// Minimum: window < minSum

// 8. AVERAGE OF EVERY K-SIZED WINDOW

// const numbers = [2, 4, 6, 8, 10];
// const k = 2;
// let left = 0;
// let sum = 0;
// let averages = [];
// for (let right = 0; right < numbers.length; right++) {
//     sum += numbers[right];
//     if (right - left + 1 === k) {
//         averages.push(sum / k);
//         sum -= numbers[left];
//         left++;
//     }
// }
// console.log(averages); [3, 5, 7, 9]

// IMPORTANT:
// Average = Window Sum / Window Size
// We use push() to store each window's average.

// 9. IMPORTANT OPERATORS

// sum += numbers[right];
// Means:
// sum = sum + numbers[right];
// Adds the incoming element without losing the previous window's sum.

// sum -= numbers[left];
// Means:
// sum = sum - numbers[left];
// Removes the outgoing element.

// Difference:
// =   means assignment (replace previous value)
// +=  means addition and assignment
// -=  means subtraction and assignment

// Sliding Window needs += and -=
// because we continuously update the existing sum.

// 10. TIME AND SPACE COMPLEXITY

// Time Complexity: O(n)
// Why?
// The right pointer visits each element once.
// The left pointer also moves forward at most n times.
// We don't repeatedly traverse the same window.
// Space Complexity: O(1)

// Why?
// We use only a few variables.
// No additional data structure is needed.

// NOTE:
// If we store all averages or subarrays in an output
// array, the output itself requires additional space.

// 11. EDGE CASES TO REMEMBER

// 1. Empty array:
//    No valid window exists.
//
// 2. k = 1:
//    Every individual element becomes a window.
//
// 3. k = numbers.length:
//    Only one complete window exists.
//
// 4. k > numbers.length:
//    No valid window exists.
//
// 5. Negative numbers:
//    Use -Infinity for maximum initialization and Infinity for minimum initialization.

// 6. Duplicate elements:
//    Sliding Window handles duplicates normally.

// 7. All elements equal:
//    Every window may have the same sum.

// 8. Invalid k:
//    Check that k is a positive integer.

// IMPORTANT:
// Always check whether a valid window can be formed.

// 12. FIXED-SIZE VS VARIABLE-SIZE WINDOW

// FIXED-SIZE SLIDING WINDOW:
// Window size is already given (k).
// Example: Maximum sum of 3 consecutive elements.

// Condition:
// right - left + 1 === k

// VARIABLE-SIZE SLIDING WINDOW:

// Window size changes depending on a condition.
// We expand and shrink the window as required.

// Example:
// Find the longest subarray whose sum is less than or equal to a target.

// Fixed-size and variable-size sliding windows are different patterns.

// 13. WHEN SHOULD YOU THINK ABOUT SLIDING WINDOW?

// Look for these problem descriptions:
// 1. Consecutive elements.
// 2. Contiguous subarray.
// 3. Maximum sum of k consecutive elements.
// 4. Minimum sum of k consecutive elements.
// 5. Average of every k-sized window.
// 6. Longest or shortest valid subarray.

// IMPORTANT:
// Sliding Window is especially useful when
// the problem involves continuous portions of an array.

// 14. DAY 14 KEY TAKEAWAYS

// 1. Sliding Window reduces repeated calculations.
// 2. Fixed-size window uses a given k.
// 3. right expands the window.
// 4. left removes elements from the beginning.
// 5. right - left + 1 gives window size.
// 6. += adds the incoming element.
// 7. -= removes the outgoing element.
// 8. Maximum uses -Infinity.
// 9. Minimum uses Infinity.
// 10. Average = sum / k.
// 11. Fixed-size Sliding Window generally takes O(n) time.
// 12. Always dry-run your code.

// DAY 15 – VARIABLE SIZE SLIDING WINDOW

// 1. WHAT IS SLIDING WINDOW?
// Sliding Window is a DSA technique used to solve problems involving continuous (contiguous) subarrays or substrings.

// Instead of repeatedly calculating from scratch,we maintain a window and update it as we move.

// There are TWO main types:

// A. FIXED SIZE SLIDING WINDOW
// - Window size is already given (k).
// - Window always contains exactly k elements.
// - Example: Maximum sum of k consecutive elements.

// B. VARIABLE SIZE SLIDING WINDOW
// - Window size is not fixed.
// - Window expands and shrinks depending on a condition.
// - Example: Longest subarray with sum <= target.


// 2. VARIABLE SIZE SLIDING WINDOW

// TWO POINTERS:

// left  = Starting point of the window.
// right = Ending point of the window.

// right moves forward to EXPAND the window.
// left moves forward to SHRINK the window.
//
// windowsum / zeroCount / charCount:
// Variables used to maintain information about
// the current window.

// maxLength = Stores the longest valid window.
// minLength = Stores the shortest valid window.

// Current window length:
// right - left + 1

// 3. MINIMUM SUBARRAY SUM >= TARGET

// Problem:
// Find the minimum length of a continuous subarray whose sum is greater than or equal to target.

// LOGIC:

// 1. Expand window using right.
// 2. Add numbers[right] to windowsum.
// 3. When windowsum >= target:
//    - Calculate current window length.
//    - Update minimum length.
//    - Remove numbers[left].
//    - Move left forward.
// 4. Repeat shrinking while condition is satisfied.
// 5. If no valid window exists, return 0.

// IMPORTANT:
// Use >= because the sum can be exactly equal to the target.

// Initialize minimum length:
// let minLength = numbers.length + 1;

// 4. LONGEST SUBARRAY SUM <= TARGET

// Problem:
// Find the longest continuous subarray whose sum is less than or equal to target.

// LOGIC:

// 1. Expand window using right.
// 2. Add numbers[right] to windowsum.
// 3. If windowsum > target:
//    - Remove numbers[left].
//    - Move left forward.
// 4. Repeat until windowsum <= target.
// 5. Calculate current window length.
// 6. Update maximum length.

// IMPORTANT:
// We shrink only when the condition is violated.

// Use:
// while (windowsum > target)

// 5. LONGEST SUBSTRING WITHOUT DUPLICATES

// Problem:
// Find the longest substring without repeating characters.

// Example:
// "abcabcbb"

// Answer: 3
// Longest substring: "abc"

// LOGIC:

// 1. Expand window using right.
// 2. Get the current character.
// 3. Store its frequency in an object.
// 4. If its frequency becomes greater than 1:
//    - Shrink window using left.
//    - Decrease the frequency of outgoing characters.
// 5. Continue until the duplicate disappears.
// 6. Calculate current window length.
// 7. Update maximum length.

// IMPORTANT:
// Use a frequency object to track characters.
// charCount[character] = frequency

// Use while instead of if because removing one character might not always make the window valid.

// 6. MAXIMUM CONSECUTIVE ONES III

// Problem:
// Given an array containing 0s and 1s,
// find the maximum consecutive ones possible after flipping at most k zeros.

// Example:
// [1,1,1,0,0,0,1,1,1,1,0]
// k = 2
// Answer: 6

// LOGIC:

// 1. Expand window using right.
// 2. If numbers[right] === 0:
//    - Increase zeroCount.
// 3. If zeroCount > k:
//    - Check numbers[left].
//    - If it is 0, decrease zeroCount.
//    - Move left forward.
// 4. Calculate current window length.
// 5. Update maxLength.

// IMPORTANT:
// We don't actually change zeros into ones.
// We only count how many zeros exist in the window.

// A valid window can contain:
// - Zero zeros.
// - One zero.
// - At most k zeros.

// 7. WHY DO WE USE WHILE IN SLIDING WINDOW?

// IF:
// Checks the condition only once.

// WHILE:
// Keeps checking until the condition becomes valid.

// Example:
//
// while (windowsum > target) {
//     windowsum -= numbers[left];
//     left++;
// }

// We may need to remove multiple elements before the window becomes valid.

// Remember:
// WHILE is commonly used to maintain window validity.

// 8. TRACKING SUBARRAY / SUBSTRING

// To remember the actual longest or shortest window:

// let bestStart = 0;
// let bestEnd = -1;

// Whenever we find a better window:

// bestStart = left;
// bestEnd = right;

// To calculate its length:

// right - left + 1

// To retrieve the elements, loop from bestStart to bestEnd.

// For strings, use:
// longestSubstring += str[i];

// 9. TIME AND SPACE COMPLEXITY

// Sliding Window generally takes O(n) time.

// WHY?
// - right visits each element once.
// - left also moves forward and visits each element
//   at most once.
// - Therefore, we don't repeatedly process elements.

// Space Complexity:

// O(1):
// When using only a fixed number of variables.

// O(k):
// When maintaining a frequency structure containing
// up to k distinct elements.

// O(n):
// When storing the resulting subarray or substring.

// 10. IMPORTANT EDGE CASES

// Always consider:
// 1. Empty array or string.
// 2. Single element.
// 3. Target greater than total array sum.
// 4. Target equal to an element.
// 5. No valid subarray.
// 6. Entire array is the answer.
// 7. Multiple windows have the same length.
// 8. k = 0.
// 9. All elements are zeros.
// 10. All elements are ones.
// 11. Duplicate characters.
// 12. All characters are unique.

// IMPORTANT LIMITATION:
// Sum-based sliding window problems generally require non-negative array elements.
// Negative numbers can break the normal expand/shrink logic because removing an element may increase the window sum.

// 11. HOW TO IDENTIFY VARIABLE SIZE SLIDING WINDOW

// Look for these problem statements:

// - Longest continuous subarray.
// - Shortest continuous subarray.
// - Longest substring.
// - Minimum length.
// - Maximum length.
// - Sum <= target.
// - Sum >= target.
// - At most K zeros.
// - No repeating characters.

// Ask yourself:
// 1. Is the problem asking about a continuous section?
// 2. Can I expand the window using right?
// 3. Can I restore validity by moving left?
// 4. Do I need the minimum or maximum window?

// If these conditions fit, sliding window might be an appropriate approach.

// DAY 15 FINAL TAKEAWAY

// FIXED SIZE:
// Window size remains constant.

// VARIABLE SIZE:
// Window size changes dynamically.

// right = EXPAND
// left  = SHRINK

// while = Maintain window validity.

// right - left + 1 = Current window length.

// maxLength = Longest valid window.
// minLength = Shortest valid window.

// Most importantly:
// Understand WHEN to expand and WHEN to shrink.
// Don't memorise the code. Understand the condition.

/*
             DAY 16 – LOGIC BUILDING & DSA
             TOPIC: PREFIX SUM + HASH MAP

1. WHAT IS PREFIX SUM?

Prefix Sum means storing the cumulative sum of an array.

Cumulative means adding the current element to the sum of all previous elements.

Example:

Original Array:
[2, 4, 6, 8, 10]

Prefix Sum:
[2, 6, 12, 20, 30]

HOW?

2       = 2
2 + 4   = 6
6 + 6   = 12
12 + 8  = 20
20 + 10 = 30

Think of it like a running bank balance.

Every new transaction gets added to your previous balance.

WHY USE PREFIX SUM?

Suppose we repeatedly need the sum of different ranges.

Instead of adding elements again and again, we calculate cumulative sums once and reuse them.

CODE: BUILD PREFIX SUM

const numbers = [2, 4, 6, 8, 10];

let prefix = [];

// Stores the running total.
// Initially, no element has been added.
let sum = 0;

for (let i = 0; i < numbers.length; i++) {

    // Add the current element to the previous sum.
    sum += numbers[i];

    // Store the updated sum in the prefix array.
    prefix.push(sum);
}

console.log(prefix);

// Output: [2, 6, 12, 20, 30]

// DRY RUN:
//
// i = 0: sum = 0 + 2  = 2
// i = 1: sum = 2 + 4  = 6
// i = 2: sum = 6 + 6  = 12
// i = 3: sum = 12 + 8 = 20
// i = 4: sum = 20 + 10 = 30
//
// TIME: O(n)
// SPACE: O(n)
//
// O(n) means we visit every element once.
// O(n) space means we create another array.

2. PREFIX SUM WITH INITIAL ZERO

WHY DO WE ADD ZERO AT THE BEGINNING?

Instead of:

[2, 6, 12, 20, 30]

We create:

[0, 2, 6, 12, 20, 30]

The zero represents an empty prefix (no elements added).

This makes range sum calculations easier because we don't need special conditions when left = 0.

IMPORTANT DIFFERENCE:

Original Array:

Index:   0  1  2  3
Value:   2  4  6  8

Prefix Array:

Index:   0  1  2   3   4
Value:   0  2  6  12  20

prefix[i] stores the sum of the first i elements
of the original array.

CODE

const numbers = [2, 4, 6, 8];

const prefix = [0];

// Start from original array index 0.
for (let i = 0; i < numbers.length; i++) {

    // prefix[i] contains the sum before the current element.
    // Add the current element to get the next prefix sum.
    prefix[i + 1] = prefix[i] + numbers[i];
}

console.log(prefix);

// Output: [0, 2, 6, 12, 20]

// WHY i + 1?

// Original array has n elements.
// Prefix array has n + 1 elements.

// prefix[0] = 0 means no elements have been added.
// prefix[1] = sum of first element.
// prefix[2] = sum of first two elements.
// prefix[3] = sum of first three elements.

// TIME: O(n)
// SPACE: O(n)

3. RANGE SUM QUERY

PROBLEM:

Find the sum of elements between two indices.

Example:

const numbers = [2, 4, 6, 8, 10];

left = 1
right = 3

Required elements:

Index:  0  1  2  3   4
Array:  2  4  6  8  10

We need:

4 + 6 + 8 = 18

FORMULA:

rangeSum = prefix[right + 1] - prefix[left];

WHY THIS FORMULA?

Prefix array:

Index:   0  1  2   3   4   5
Value:   0  2  6  12  20  30

prefix[right + 1] = prefix[4] = 20

This contains:
2 + 4 + 6 + 8

prefix[left] = prefix[1] = 2

This contains:
2

Subtract:

20 - 2 = 18

We remove the elements before our required range.

CODE

const numbers = [2, 4, 6, 8, 10];

const left = 1;
const right = 3;

const prefix = [0];

// STEP 1: Build Prefix Sum.
for (let i = 0; i < numbers.length; i++) {

    prefix[i + 1] = prefix[i] + numbers[i];
}

// STEP 2: Calculate range sum.
const sum = prefix[right + 1] - prefix[left];

console.log(sum);

// Output: 18

// TIME: O(n) preprocessing.
// EACH QUERY: O(1).

// O(1) means the calculation takes constant time,
// regardless of the size of the range.


4. MULTIPLE RANGE SUM QUERIES

PROBLEM:

Answer multiple range sum queries using one prefix array.

Example:

const numbers = [1, 2, 3, 4, 5];

const queries = [
    [0, 2],
    [1, 3],
    [2, 4]
];

Expected answers:

[0, 2] = 1 + 2 + 3 = 6
[1, 3] = 2 + 3 + 4 = 9
[2, 4] = 3 + 4 + 5 = 12

WHY TWO LOOPS?

FIRST LOOP:
Builds the prefix array only once.

SECOND LOOP:
Processes every query using the existing prefix array.

We don't need to traverse the original array again for every query.

CODE

const numbers = [1, 2, 3, 4, 5];

const queries = [
    [0, 2],
    [1, 3],
    [2, 4]
];

const prefix = [0];

// STEP 1: Build Prefix Sum once.
for (let i = 0; i < numbers.length; i++) {

    prefix[i + 1] = prefix[i] + numbers[i];
}

// STEP 2: Process each query.
for (let i = 0; i < queries.length; i++) {

    // Each query contains two indices.
    const left = queries[i][0];
    const right = queries[i][1];

    // Calculate sum without traversing original array.
    const sum = prefix[right + 1] - prefix[left];

    console.log(sum);
}

// OUTPUT:
// 6
// 9
// 12
//
// n = number of array elements.
// q = number of queries.
//
// TIME: O(n + q)
// SPACE: O(n)

5. EQUILIBRIUM INDEX

WHAT IS EQUILIBRIUM INDEX?

An index where:

LEFT SUM = RIGHT SUM

IMPORTANT:

- Current element is excluded from both sides.
- Left means elements before the current index.
- Right means elements after the current index.
- Return -1 if no equilibrium index exists.

Example:

const numbers = [1, 3, 5, 2, 2];

Index:  0  1  2  3  4
Array:  1  3  5  2  2

Check index 2:

Current element = 5

Left Sum:
1 + 3 = 4

Right Sum:
2 + 2 = 4

Both are equal.

Answer = 2

HOW TO SOLVE USING PREFIX SUM?

First calculate the total sum.

totalSum = sum of all array elements.

LEFT SUM:

leftSum = prefix[i];

WHY?

prefix[i] contains all elements before current index.

RIGHT SUM:

rightSum = totalSum - prefix[i + 1];

WHY?

totalSum contains every element.

prefix[i + 1] contains all elements before and including the current element.

Subtracting them leaves only the right-side elements.

CODE

const numbers = [1, 3, 5, 2, 2];

const prefix = [0];

// STEP 1: Build Prefix Sum.
for (let i = 0; i < numbers.length; i++) {

    prefix[i + 1] = prefix[i] + numbers[i];
}

// STEP 2: Calculate total sum.
const totalSum = prefix[numbers.length];

// Initially assume no equilibrium index exists.
let equilibriumIndex = -1;

// STEP 3: Check every index.
for (let i = 0; i < numbers.length; i++) {

    // Sum of elements before current index.
    const leftSum = prefix[i];

    // Sum of elements after current index.
    const rightSum = totalSum - prefix[i + 1];

    // Compare both sides.
    if (leftSum === rightSum) {

        equilibriumIndex = i;

        // Stop because we found the first equilibrium index.
        break;
    }
}

console.log(equilibriumIndex);

// OUTPUT: 2
//
// If no equilibrium index exists, output remains -1.
//
// TIME: O(n)
// SPACE: O(n)


6. SUBARRAY SUM EQUALS K – BRUTE FORCE

PROBLEM:

Find the number of contiguous subarrays whose sum = K.

Example:

numbers = [1, 2, 3, 4, 5]
k = 9

VALID SUBARRAYS:

[2, 3, 4] = 9
[4, 5] = 9

ANSWER = 2

WHAT IS A CONTIGUOUS SUBARRAY?

A subarray contains consecutive elements.

[2, 3, 4] = Valid.

[2, 4] = Not valid because 3 is missing.

BRUTE FORCE LOGIC

- Outer loop chooses the starting index.
- Inner loop chooses the ending index.
- Prefix Sum calculates the subarray sum.
- If sum equals K, increase count.

WHY NESTED LOOPS?

Because we check every possible starting and ending position.

CODE


const numbers = [1, 2, 3, 4, 5];
const k = 9;

const prefix = [0];

// STEP 1: Build Prefix Sum.
for (let i = 0; i < numbers.length; i++) {

    prefix[i + 1] = prefix[i] + numbers[i];
}

let count = 0;

// STEP 2: Choose starting index.
for (let i = 0; i < numbers.length; i++) {

    // STEP 3: Choose ending index.
    for (let j = i; j < numbers.length; j++) {

        // Calculate sum between index i and j.
        const subarraySum = prefix[j + 1] - prefix[i];

        // Check whether sum equals K.
        if (subarraySum === k) {
            count++;
        }
    }
}

console.log(count);

// OUTPUT: 2
//
// TIME: O(n²)
// SPACE: O(n)
//
// BRUTE FORCE IS CORRECT BUT SLOW FOR LARGE ARRAYS.

7. SUBARRAY SUM EQUALS K – OPTIMIZED

PATTERN:

PREFIX SUM + HASH MAP

THIS IS THE MOST IMPORTANT CONCEPT OF DAY 16.

FIRST UNDERSTAND THE MATH:

We know:

Current Prefix Sum - Previous Prefix Sum = K

Rearrange:

Previous Prefix Sum = Current Prefix Sum - K

Example:

Current Prefix Sum = 10
K = 9

Required Previous Prefix Sum:

10 - 9 = 1

If we have previously encountered prefix sum 1,the elements between those positions have a sum of 9.

WHY HASH MAP?

A Hash Map stores information as key-value pairs.

Here:

KEY = Previously encountered prefix sum.

VALUE = How many times that prefix sum appeared.

Example:

frequency = {
    0: 1,
    1: 2,
    3: 1
}

This means:

Prefix sum 0 appeared once.
Prefix sum 1 appeared twice.
Prefix sum 3 appeared once.

WHY DO WE STORE FREQUENCY?

The same prefix sum can appear multiple times.

Each occurrence can represent a different valid subarray.

IMPORTANT:

frequency[0] = 1;

WHY?

It represents the empty prefix before the array starts.

This allows us to count subarrays starting from index 0.

CODE: OPTIMIZED SOLUTION

const numbers = [1, 2, 3, 4, 5];
const k = 9;

// Stores the current cumulative sum.
let sum = 0;

// Counts the valid subarrays.
let count = 0;

// Stores previous prefix sums and their frequencies.
const frequency = {};

// Empty prefix has appeared once.
// Important for subarrays starting at index 0.
frequency[0] = 1;

// Traverse the array only once.
for (let i = 0; i < numbers.length; i++) {

    // STEP 1:
    // Add current element to running sum.
    sum += numbers[i];

    // STEP 2:
    // Find the previous prefix sum needed
    // to make the subarray sum equal to K.
    const required = sum - k;

    // STEP 3:
    // Check whether the required prefix sum exists.
    if (frequency[required] !== undefined) {

        // Add its frequency because the same prefix sum
        // may have appeared multiple times.
        count += frequency[required];
    }

    // STEP 4:
    // Store the current prefix sum.
    //
    // If it already exists, increase its frequency.
    // Otherwise, initialize its frequency to 1.
    frequency[sum] = (frequency[sum] || 0) + 1;
}

console.log(count);

// OUTPUT: 2
//
// TIME: O(n) average case.
// SPACE: O(n)


8. UNDERSTANDING THE OPTIMIZED CODE – DRY RUN
INPUT:

numbers = [1, 2, 3, 4, 5]
k = 9

INITIAL VALUES:

sum = 0
count = 0

frequency = {
    0: 1
}

WHY 0:1?

It represents the empty prefix before the first element.

ITERATION 1

Current element = 1

sum = 0 + 1 = 1

required = sum - k
required = 1 - 9 = -8

Is -8 present in frequency?

NO.

count = 0

Store current sum:

frequency = {
    0: 1,
    1: 1
}

ITERATION 2


Current element = 2

sum = 1 + 2 = 3

required = 3 - 9 = -6

Is -6 present?

NO.

count = 0

Store current sum:

frequency = {
    0: 1,
    1: 1,
    3: 1
}

ITERATION 3

Current element = 3

sum = 3 + 3 = 6

required = 6 - 9 = -3

Is -3 present?

NO.

count = 0

Store current sum:

frequency = {
    0: 1,
    1: 1,
    3: 1,
    6: 1
}

ITERATION 4

Current element = 4

sum = 6 + 4 = 10

required = 10 - 9 = 1

Is 1 present?

YES!

frequency[1] = 1

count = 0 + 1 = 1

This represents:

[2, 3, 4] = 9

Store current sum 10.

ITERATION 5

Current element = 5

sum = 10 + 5 = 15

required = 15 - 9 = 6

Is 6 present?

YES!

frequency[6] = 1

count = 1 + 1 = 2

This represents:

[4, 5] = 9

Store current sum 15.

FINAL ANSWER

count = 2

Valid subarrays:

[2, 3, 4]
[4, 5]

9. BRUTE FORCE VS OPTIMIZED


BRUTE FORCE:

- Uses nested loops.
- Checks every possible subarray.
- Time Complexity: O(n²).
- Space Complexity: O(n) when using prefix array.

OPTIMIZED:

- Uses Prefix Sum + Hash Map.
- Uses only one traversal.
- Avoids nested loops.
- Time Complexity: O(n) average case.
- Space Complexity: O(n).

WHY IS OPTIMIZED BETTER?

Imagine an array with 100,000 elements.

Brute force checks approximately billions ofpossible ranges.

Optimized approach processes the array in one pass.

This is why optimization matters in coding interviews.


10. IMPORTANT EDGE CASES

Always test your solutions with different inputs.

1. SINGLE ELEMENT

[5]
k = 5

Expected answer: 1

2. NEGATIVE NUMBERS

[-1, -2, 3]
k = -3

Expected answer: 1

3. ALL ZEROS

[0, 0, 0]
k = 0

Expected answer: 6

WHY 6?

[0]
[0]
[0]
[0, 0]
[0, 0]
[0, 0, 0]

4. NO VALID SUBARRAY

[1, 2, 3]
k = 10

Expected answer: 0

5. ENTIRE ARRAY

[1, 2, 3]
k = 6

Expected answer: 1

6. REPEATED PREFIX SUMS

[1, -1, 1, -1]
k = 0

Expected answer: 4

IMPORTANT:

- Negative numbers can exist.
- Zero can exist.
- Prefix sums can repeat.
- The same prefix sum can represent multiple subarrays.
- Never assume all numbers are positive.


11. IMPORTANT FORMULAS TO REMEMBER

// 1. BUILD PREFIX SUM

prefix[i + 1] = prefix[i] + numbers[i];

// 2. RANGE SUM

sum = prefix[right + 1] - prefix[left];

// 3. EQUILIBRIUM INDEX

leftSum = prefix[i];

rightSum = totalSum - prefix[i + 1];

// 4. SUBARRAY SUM EQUALS K

required = currentPrefixSum - k;

// 5. HASH MAP FREQUENCY UPDATE

frequency[sum] = (frequency[sum] || 0) + 1;

12. WHEN TO USE PREFIX SUM?

Use Prefix Sum when:

1. Finding the sum of a particular range.
2. Answering multiple range sum queries.
3. Finding equilibrium index.
4. Finding contiguous subarrays with a particular sum.
5. Working with cumulative calculations.

IMPORTANT DISTINCTION:

PREFIX SUM:
Useful when previous cumulative calculations can help answer future questions.

SLIDING WINDOW:
Useful when maintaining a moving window over a contiguous part of an array.

HASH MAP:
Useful when storing and retrieving information quickly using keys.
*/
