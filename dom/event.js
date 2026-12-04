// JAVASCRIPT DOM EVENTS - COMPLETE NOTES

// 1. WHAT IS A DOM EVENT?

// DOM Event = An action or occurrence that happens on a webpage.

// Examples:
// - User clicks a button.
// - User types something in an input.
// - User submits a form.
// - User moves the mouse.
// - User presses a keyboard key.
// - User scrolls the page.

// JavaScript listens for these events and responds to them.

// Example:
// User clicks a button -> JavaScript executes a function.

// 2. BASIC STRUCTURE OF AN EVENT

// HTML:
// <button id="btn">Click Me</button>

// JavaScript:

const button = document.querySelector("#btn");

button.addEventListener("click", function () {
    console.log("Button clicked!");
});

// UNDERSTAND EACH PART:

// button
// - The HTML element on which we want to listen for an event.

// addEventListener()
// - A method that listens for a particular event.

// "click"
// - The type of event we want to listen for.

// function()
// - The code that executes when the event happens.

// console.log()
// - The action we want to perform.

// SIMPLE FORMULA:

// element.addEventListener("event", function() {
//     // What should happen when the event occurs?
// });


// 3. WHY DO WE USE addEventListener()?

// Because we want JavaScript to respond to user actions.

// Without events:
// - A button is just a button.
// - An input is just an input.

// With events:
// - A button can open a menu.
// - An input can validate user data.
// - A form can submit information.
// - A search box can filter results.

// addEventListener() connects USER ACTIONS with JAVASCRIPT ACTIONS.

// 4. MOST IMPORTANT DOM EVENTS
// A. CLICK EVENT

// Use case:
// - Button clicks.
// - Opening menus.
// - Showing or hiding content.
// - Adding products to cart.

// HTML:
// <button id="btn">Click</button>

// JavaScript:

const btn = document.querySelector("#btn");

btn.addEventListener("click", function () {
    console.log("Button was clicked");
});

// B. INPUT EVENT

// Use case:
// - Search boxes.
// - Live character counting.
// - Checking what the user is typing.

// HTML:
// <input id="name" type="text">

// JavaScript:

const nameInput = document.querySelector("#name");

nameInput.addEventListener("input", function () {
    console.log(nameInput.value);
});

// IMPORTANT:
// input event runs whenever the input value changes.

// .value gives us the current value entered by the user.

// C. CHANGE EVENT

// Use case:
// - Dropdown selection.
// - Checkbox selection.
// - Selecting a different option.

// HTML:
// <select id="city">
//     <option value="Mumbai">Mumbai</option>
//     <option value="Delhi">Delhi</option>
// </select>

// JavaScript:

const city = document.querySelector("#city");

city.addEventListener("change", function () {
    console.log(city.value);
});

// IMPORTANT:
// change event runs when the value is changed and committed.

// D. SUBMIT EVENT

// Use case:
// - Login forms.
// - Registration forms.
// - Contact forms.
// - Booking forms.

// HTML:
// <form id="myForm">
//     <input type="text" id="username">
//     <button type="submit">Submit</button>
// </form>

// JavaScript:

const form = document.querySelector("#myForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    console.log("Form submitted");

});

// IMPORTANT:

// event = An object containing information about the event.

// preventDefault()
// - Stops the browser's default action.

// For forms:
// - Normally, submitting a form can reload or navigate the page.
// - preventDefault() stops that default behaviour.
// We can now validate the form or send data using an API.

// E. KEYDOWN EVENT

// Use case:
// - Detecting keyboard keys.
// - Keyboard shortcuts.
// - Enter key functionality.

// HTML:
// <input id="search" type="text">

// JavaScript:

const search = document.querySelector("#search");

search.addEventListener("keydown", function (event) {

    console.log(event.key);

});

// IMPORTANT:
// keydown = Runs when a keyboard key is pressed.
// event.key = Tells us which key was pressed.

// F. MOUSEOVER EVENT

// Use case:
// - Hover effects.
// - Showing additional information.
// - Changing an element's appearance.

// HTML:
// <div id="box">Hover over me</div>

// JavaScript:

const box = document.querySelector("#box");

box.addEventListener("mouseover", function () {
    console.log("Mouse entered the element");
});

// mouseover = Runs when the mouse moves onto an element.

// G. MOUSEOUT EVENT

// Use case:
// - Removing hover effects.
// - Hiding additional information.

// HTML:
// <div id="box">Move mouse away</div>

// JavaScript:

box.addEventListener("mouseout", function () {
    console.log("Mouse left the element");
});

// H. LOAD EVENT
// Use case:
// - Running code after a page or resource loads.
// - Initializing certain webpage features.

// window.addEventListener("load", function () {

//     console.log("Page and its resources are loaded");

// });
// load = Runs after the page and its dependent resources finish loading.


// 5. UNDERSTANDING THE EVENT OBJECT

// Whenever an event happens, JavaScript provides an EVENT OBJECT.

// We usually receive it as a parameter in our callback function.

// Example:

button.addEventListener("click", function (event) {

    console.log(event);

});

// event contains information about what happened.

// IMPORTANT EVENT OBJECT PROPERTIES:

// event.target
// - The actual element on which the event occurred.

// event.type
// - The event name (click, input, submit, etc.).

// event.key
// - The keyboard key pressed.

// event.preventDefault()
// - Stops the browser's default action.

// event.currentTarget
// - The element whose event listener is currently executing.

// Example:

button.addEventListener("click", function (event) {

    console.log(event.target);
    console.log(event.type);
    console.log(event.currentTarget);

});

// 6. DIFFERENCE BETWEEN target AND currentTarget

// event.target:
// - The actual element where the event originated.

// event.currentTarget:
// - The element on which the event listener is attached.

// Example:
// HTML:
// <div id="parent">
//     <button id="child">Click Me</button>
// </div>

// JavaScript:

const parent = document.querySelector("#parent");

parent.addEventListener("click", function (event) {

    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);

});

// If we click the button:
// target = button
// currentTarget = parent div

// WHY?
// Because the listener is attached to the parent,
// but the click originated on the button.


// 7. EVENT BUBBLING
// Event bubbling means an event moves from the child element
// towards its parent elements.

// Example:
// HTML:
// <div id="parent">
//     <button id="child">Click Me</button>
// </div>

// JavaScript:

const parentElement = document.querySelector("#parent");
const childElement = document.querySelector("#child");

parentElement.addEventListener("click", function () {
    console.log("Parent clicked");
});

childElement.addEventListener("click", function () {
    console.log("Child clicked");
});

// When we click the button, output:
// Child clicked
// Parent clicked

// WHY?
// 1. Click happens on the button.
// 2. Button's event listener executes.
// 3. Event bubbles up to the parent.
// 4. Parent's event listener executes.
// This is called EVENT BUBBLING.


// 8. EVENT DELEGATION
// Event delegation means:
// Instead of attaching event listeners to many child elements,
// attach ONE event listener to their common parent.

// Use case:
// - Shopping cart products.
// - Todo lists.
// - Dynamic lists.
// - Product lists loaded from an API.

// HTML:
// <ul id="list">
//     <li>Apple</li>
//     <li>Banana</li>
//     <li>Mango</li>
// </ul>

// JavaScript:

const list = document.querySelector("#list");

list.addEventListener("click", function (event) {

    if (event.target.tagName === "LI") {

        console.log(event.target.textContent);

    }

});

// HOW DOES IT WORK?
// 1. We attach only ONE listener to the ul.
// 2. User clicks any li.
// 3. Event bubbles from li to ul.
// 4. Parent listener receives the event.
// 5. event.target identifies which li was clicked.

// BENEFIT:
// - Fewer event listeners.
// - Cleaner code.
// - Works for dynamically added child elements too.

// 9. preventDefault() VS stopPropagation()

// preventDefault():
// Stops the browser's default action.

// Example:
// - Prevent form submission from reloading the page.
// - Prevent a link from navigating to another page.

// stopPropagation():
// Stops the event from bubbling to parent elements.

// IMPORTANT:
// preventDefault() = Stops DEFAULT BROWSER BEHAVIOUR.
// stopPropagation() = Stops EVENT PROPAGATION.


// 10. REMOVING AN EVENT LISTENER
// Sometimes we want to stop listening for an event.
// For that, we use removeEventListener().

// IMPORTANT:
// We must use the same function reference.

// Example:

function sayHello() {
    console.log("Hello");
}

button.addEventListener("click", sayHello);

// Remove listener:

button.removeEventListener("click", sayHello);

// Now clicking the button will not execute sayHello.

// NOTE:
// An anonymous function written directly inside
// addEventListener cannot easily be removed later.
// Use a named function when you need to remove it.

// 11. REAL-WORLD USE CASES
// LOGIN FORM:

// 1. User enters email and password.
// 2. input event can detect changes.
// 3. submit event handles form submission.
// 4. preventDefault() prevents page reload.
// 5. JavaScript sends data to the backend.

// SEARCH BOX:

// 1. User types a product name.
// 2. input event executes.
// 3. JavaScript reads input.value.
// 4. Products are filtered.
// 5. Matching products are displayed.

// SHOPPING CART:

// 1. User clicks Add to Cart.
// 2. click event executes.
// 3. JavaScript identifies the product.
// 4. Product is added to cart.
// 5. Cart quantity and total are updated.

// DROPDOWN MENU:

// 1. User clicks menu button.
// 2. click event executes.
// 3. JavaScript adds or removes a CSS class.
// 4. Menu opens or closes.

// TODO APP:

// 1. User enters a task.
// 2. submit event executes.
// 3. JavaScript creates a new li.
// 4. New li is added to the list.
// 5. Event delegation handles clicks on list items.

// 12. MOST IMPORTANT THINGS TO REMEMBER

// 1. DOM Event = An action happening on a webpage.

// 2. addEventListener() = Listens for an event.

// 3. Event type = The action we want to detect.

// 4. Callback function = The code that runs when
//    the event happens.

// 5. Event object = Contains information about the event.

// 6. event.target = Where the event originated.

// 7. event.currentTarget = Where the listener is attached.

// 8. preventDefault() = Stops the browser's default action.

// 9. Event bubbling = Event travels from child to parent.

// 10. Event delegation = One parent listener handles
//     events from multiple child elements.

// 11. removeEventListener() = Removes an event listener.

// 12. input = Detects changes while typing.

// 13. change = Detects a committed value change.

// 14. submit = Detects form submission.

// 15. click = Detects mouse clicks.
