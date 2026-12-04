/*
WHAT IS THE DOM? (Document Object Model)
- When a browser loads your HTML file, it converts every HTML tag into a live
  JavaScript object.
- Together, these objects form an upside-down family tree called the DOM:
  
      document (The entire webpage)
         └── <html> (Root element)
              ├── <head>
              └── <body>
                   └── <div class="container">  <-- Parent
                        ├── <h1>Title</h1>      <-- Child / Sibling
                        └── <p>Text</p>         <-- Child / Sibling

- Why does it matter? JavaScript cannot directly read or change raw HTML files.
  Instead, JS talks to the DOM. When JS modifies an object in the DOM tree, the
  browser immediately updates what the user sees on the screen.
- Every tag in this tree is called a "Node" (specifically, an "Element Node").

1. SELECTING ELEMENTS (Finding things in the DOM tree)
*/

// A. Modern & Most Used (Accepts any CSS selector: #id, .class, div > p)
const singleEl = document.querySelector('.box');       // Returns FIRST matching element (or null)
const allEls = document.querySelectorAll('.box');      // Returns a NodeList of ALL matching elements

// B. Classic & Fast (Specific to ID, Class, or Tag)
const byId = document.getElementById('header');        // Returns single element (no '#' needed)
const byClass = document.getElementsByClassName('btn');// Returns live HTMLCollection (no '.' needed)
const byTag = document.getElementsByTagName('p');      // Returns live HTMLCollection


/*
2. NODELIST vs HTMLCOLLECTION (The groups you get back)
- When you select multiple elements, you don't get a standard JS Array. You get
  an "array-like" list (NodeList or HTMLCollection).
- Neither supports .map(), .filter(), or .reduce() directly.
- Convert either to a real Array using: Array.from(list) OR [...list]
*/

// NodeList (returned by querySelectorAll)
// - Static: A snapshot in time. Does NOT auto-update if you add/remove elements later.
// - Has .forEach() built-in.
allEls.forEach(el => console.log(el));

// HTMLCollection (returned by getElementsByClassName / getElementsByTagName)
// - Live: Automatically updates itself if matching elements are added/removed later.
// - Does NOT have .forEach(). Convert to Array first to loop cleanly:
[...byClass].forEach(el => console.log(el));


/*
3. READING & EDITING CONTENT
*/
const title = document.querySelector('h1');

// Text & HTML
title.textContent = 'New Plain Text';     // BEST for text: Fast, safe, ignores HTML tags
title.innerText = 'Visible Text Only';    // Slower; respects CSS (e.g., ignores display: none)
title.innerHTML = '<span>Bold</span>';    // Parses HTML tags (Warning: avoid with user input due to XSS risk)

// Form Inputs (input, textarea, select)
const input = document.querySelector('input');
console.log(input.value);                 // Read what the user typed
input.value = 'Reset text';               // Change the input value


/*
4. EDITING ATTRIBUTES, CLASSES & STYLES
*/
const card = document.querySelector('.card');

// Attributes (src, href, id, data-*, disabled, etc.)
card.getAttribute('data-id');             // Read attribute
card.setAttribute('data-id', '42');       // Create or update attribute
card.removeAttribute('disabled');         // Delete attribute
card.hasAttribute('data-id');             // Returns true/false

// Shortcut for data-* attributes:
card.dataset.userId = '99';               // Sets data-user-id="99"

// Classes (Always use classList instead of className)
card.classList.add('active', 'highlight');// Add one or more classes
card.classList.remove('hidden');          // Remove class
card.classList.toggle('dark-mode');       // Add if missing, remove if present
card.classList.contains('active');        // Check if class exists (true/false)

// Inline Styles (Use camelCase for CSS properties)
card.style.backgroundColor = 'lightblue';
card.style.fontSize = '18px';
card.style.display = 'none';              // Hide element


/*
5. CREATING & INSERTING ELEMENTS
*/
// Step 1: Create in memory (not visible on page yet)
const newDiv = document.createElement('div');
newDiv.textContent = 'Hello World';
newDiv.classList.add('alert');

// Step 2: Attach it to the DOM tree so it appears on screen
const container = document.querySelector('.container');

container.append(newDiv);                 // Adds at the END inside container (accepts elements & text)
container.prepend(newDiv);                // Adds at the START inside container
container.before(newDiv);                 // Adds BEFORE container (as a sibling)
container.after(newDiv);                  // Adds AFTER container (as a sibling)

// Alternative: Insert raw HTML string directly without createElement
// Positions: 'beforebegin', 'afterbegin', 'beforeend', 'afterend'
container.insertAdjacentHTML('beforeend', '<p>Quick paragraph</p>');


/*
6. REMOVING & REPLACING ELEMENTS
*/
const oldItem = document.querySelector('.old-item');

oldItem.remove();                         // Modern & easiest: Deletes the element from the DOM
oldItem.replaceWith(newDiv);              // Swaps oldItem with newDiv

// Classic way (only needed for ancient browsers):
// oldItem.parentElement.removeChild(oldItem);


/*
7. TRAVERSING (Moving up, down, or sideways in the DOM tree)
*/
const item = document.querySelector('.list-item');

// // parentNode = Gets immediate parent node.
item.parentElement;                       // Move UP: Direct parent HTML element else same as parent node
item.closest('.card');                    // Move UP: Nearest ancestor matching selector
item.children;                            // Move DOWN: Direct child elements (HTMLCollection)
item.firstElementChild;                   // Move DOWN: First child element
item.lastElementChild;                    // Move DOWN: Last child element
item.nextElementSibling;                  // Move SIDEWAYS: Next sibling element
item.previousElementSibling;              // Move SIDEWAYS: Previous sibling element
item.parentElement.parentElement          // move 2 point up direct to grandparent
/*
8. EVENTS (Making the page react to user actions)
*/
const btn = document.querySelector('#submit-btn');

// Basic Event Listener
// Common events: 'click', 'input' (live typing), 'change', 'submit', 'keydown'
function handleClick(event) {
  console.log('Clicked element:', event.target);
}
btn.addEventListener('click', handleClick);

// Removing a listener (requires passing the exact same named function reference)
btn.removeEventListener('click', handleClick);

// Form Submissions (Preventing page reload)
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();                     // Stops browser from refreshing the page
  console.log('Form handled via JS!');
});


/*
9. EVENT BUBBLING & DELEGATION (Handling dynamic elements)
- Bubbling: When you click a child element, the click "bubbles up" to its parent,
  grandparent, etc., all the way to `document`.
- Delegation: Instead of attaching 100 listeners to 100 list items (which fails
  for new items added later), attach ONE listener to the parent container.
*/
const list = document.querySelector('ul');

list.addEventListener('click', (e) => {
  // Check if the clicked element (or its ancestor) matches '.delete-btn'
  const deleteBtn = e.target.closest('.delete-btn');
  
  if (deleteBtn) {
    deleteBtn.closest('li').remove();     // Deletes the specific <li> clicked
  }
});


/*
10. CLONING, DIMENSIONS & SCROLLING (Handy extras)
*/
const box = document.querySelector('.box');

// Cloning an existing element
const shallowClone = box.cloneNode(false); // Copies ONLY the tag & attributes
const deepClone = box.cloneNode(true);     // Copies tag, attributes + ALL children inside

// Size & Position on screen
const rect = box.getBoundingClientRect();  // Returns { top, left, width, height, right, bottom }

// Smooth Scrolling
box.scrollIntoView({ behavior: 'smooth' });// Scrolls the page until `box` is visible

// 11 . DocumentFragment (Bulk inserting without slowing down the browser)
// - Why: Adding 500 items one-by-one forces the browser to repaint the screen 500 times.
// - Fix: Collect them in an invisible lightweight box first, then attach it once.
const frag = document.createDocumentFragment();
['A', 'B', 'C'].forEach(txt => { const li = document.createElement('li'); li.textContent = txt; frag.append(li); });
document.querySelector('ul').append(frag); // Single screen repaint!


// 12. IntersectionObserver (Detecting when an element scrolls into view)
// - Why: Powers infinite scroll, lazy-loading images, and scroll-reveal animations.
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) console.log('Element is now visible on screen!');
});
observer.observe(document.querySelector('.lazy-box')); // Start watching '.lazy-box'


// 13. MutationObserver (Watching for live DOM changes)
// - Why: Runs code automatically whenever another script adds/removes nodes or edits attributes.
const watcher = new MutationObserver(() => console.log('DOM inside #app changed!'));
watcher.observe(document.querySelector('#app'), { childList: true, attributes: true });


// 14. DOMContentLoaded (Waiting for HTML to load before running JS)
// - Why: Ensures your selectors don't return `null` if your <script> tag is in the <head>.
// - Note: Simply adding `defer` (<script src="app.js" defer></script>) does this automatically.
document.addEventListener('DOMContentLoaded', () => console.log('HTML is ready to select!'));
