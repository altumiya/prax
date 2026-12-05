// 1. WHAT IS PROTOTYPE?
// Prototype is an object from which another object can inherit properties and methods.

// Example:

const user = {
    name: "Altaf",
    age: 30
}

const teacher = {
    subject: "JavaScript"
}

// Object.getPrototypeOf() tells us the prototype of an object.

// JavaScript internally uses prototypes to share functionality.

// If an object does not have a property or method, JavaScript looks for it in its prototype.

// This is called PROTOTYPE CHAINING.

// 2. WHAT IS BEHAVIOUR IN JAVASCRIPT?

// Behaviour means what an object CAN DO.

// Properties = What an object HAS.
// Methods = What an object CAN DO.

const student = {
    name: "Altaf",             // Property
    marks: 90,                 // Property

    study: function () {       // Behaviour / Method
        console.log("Student is studying")
    }
}
student.study()

// 3. WHY IS EVERYTHING CONNECTED TO OBJECTS?

// In JavaScript, almost everything can use objects and their prototype-based behaviour.

// Arrays, functions and objects have prototype relationships.

// Example:

const arr = [1, 2, 3]

arr.push(4)

// Where does push() come from?
// It comes from Array.prototype.

// We don't create push() every time we create an array.
// JavaScript provides it through the prototype chain.

// 4. WHY IS A FUNCTION ALSO AN OBJECT?

// In JavaScript, functions are FIRST-CLASS OBJECTS.

// This means a function can:
// 1. Be stored in a variable.
// 2. Be passed as an argument.
// 3. Be returned from another function.
// 4. Have its own properties and methods.

// Example:

function greet() {
    console.log("Hello")
}

greet.username = "Altaf"

console.log(greet.username) // Altaf

// Notice:
// greet is a function.
// But we can also attach properties to it.

// Therefore, functions are objects that can also be executed.

// Functions have an internal [[Prototype]] link.
// Ordinary functions also have a .prototype property, which is used when they are called with new.

// 5. WHAT IS Object.prototype?

// Almost all ordinary JavaScript objects ultimately inherit from Object.prototype.

// Example:

const person = {
    name: "Altaf"
}

console.log(person.toString)

// Where does toString() come from?
// Object.prototype.

// WHY DOES Object.prototype HAVE NULL AS ITS PROTOTYPE?

// Object.prototype is the END of the normal object prototype chain.

// It does not inherit from another object.

// Therefore:

console.log(Object.getPrototypeOf(Object.prototype)) // null

// IMPORTANT:
// Object.prototype itself is an object.
// Its prototype is null.

// Also, Object.create(null) creates an object that does not inherit from Object.prototype.

const emptyObject = Object.create(null)

console.log(Object.getPrototypeOf(emptyObject)) // null

// 6. PROTOTYPE CHAINING

// When JavaScript cannot find a property in an object, it searches its prototype.

// Example:

const animal = {
    eat: function () {
        console.log("Animal is eating")
    }
}

const dog = {
    bark: function () {
        console.log("Dog is barking")
    }
}

// Make animal the prototype of dog.

Object.setPrototypeOf(dog, animal)

dog.bark() // Dog is barking
dog.eat()  // Animal is eating

// How does dog.eat() work?

// 1. JavaScript checks dog.
// 2. eat is not found in dog.
// 3. JavaScript checks dog's prototype.
// 4. eat is found in animal.
// 5. Method executes.

// This searching process is called PROTOTYPE CHAINING.

// 7. PROTOTYPE PROPERTY ON OBJECT AND ARRAY

// Object.prototype = Common functionality for ordinary objects.
// Array.prototype = Common functionality for arrays.

// Your original example:

let myhero = ["thor", "spiderman"]

let heropower = {
    thor: "thunder",
    spider: "slinger"
}

// Add a method to Object.prototype.

Object.prototype.altaf = function () {
    console.log("Altaf is present in all")
}

// Almost all normal objects can access this method.
// Arrays can also access it because arrays inherit from objects.

heropower.altaf()
myhero.altaf()

// Add a method specifically to Array.prototype.

Array.prototype.heyaltaf = function () {
    console.log("Altaf is present in array")
}

myhero.heyaltaf()

// Ordinary objects cannot access heyaltaf().

heropower.heyaltaf() // TypeError

// WHY?

// Arrays inherit from Array.prototype.
// Normal objects do not inherit from Array.prototype.

// IMPORTANT:
// Avoid adding custom methods to built-in prototypes in real projects.
// It can cause naming conflicts and unexpected behaviour.

// 8. WHAT IS INHERITANCE?

// Inheritance means one object or class can reuse properties and methods of another object or class.

// Parent = Provides functionality.
// Child = Reuses that functionality.

// Benefits:
// 1. Code reuse.
// 2. Less duplicate code.
// 3. Easier maintenance.
// 4. Common functionality can be shared.

// 9. WHAT IS this?

// this refers to the current execution context.
// Its value depends on HOW a function is called.

// Example:

const user1 = {
    username: "Altaf",

    welcome: function () {
        console.log(this.username)
    }
}

user1.welcome() // Altaf

// Here this refers to user1.

// In a regular function, this depends on how the function is called.
// In an arrow function, this is inherited from the surrounding scope.
// Arrow functions do not have their own this.

// 10. WHAT IS A FACTORY FUNCTION?

// A factory function is simply a function that creates and returns objects.

// It does not require the new keyword.

// Example:

function createUser(username, score) {

    return {
        username: username,
        score: score,

        increment: function () {
            this.score++
        }
    }
}

const user2 = createUser("Altaf", 25)
const user3 = createUser("Altumiya", 30)

user2.increment()

console.log(user2.score) // 26

// BENEFITS:
// 1. Creates objects easily.
// 2. No need for new.
// 3. Can use closures to keep data private.
// 4. Useful when creating objects with different configurations.

// Factory function = Creates and returns an object.

// 11. WHAT IS A CONSTRUCTOR FUNCTION?

// A constructor function is a normal function used to create multiple objects with similar properties.

// Convention: Constructor names start with capital letters.

// Example:

function CreateUser(username, score, year = "not provided") {

    this.username = username
    this.score = score
    this.year = year
}

// Add methods to its prototype.

CreateUser.prototype.increment = function () {
    this.score++
}

CreateUser.prototype.printme = function () {

    console.log(`Score is ${this.score}`)
    console.log(`Year is ${this.year}`)
}

// Create objects using new.

const altaf2 = new CreateUser("Altaf", 25, 1994)
const altu = new CreateUser("Altumiya", 25, 1994)

altaf2.printme()
altu.printme()

// WHY USE PROTOTYPE FOR METHODS?

// Without prototype:
// Every object gets its own separate copy of the method.

// With prototype:
// All objects share the same method.

// This saves memory.

// IMPORTANT:
// Constructor function creates the object.
// Prototype provides shared methods.

// 12. WHAT DOES new KEYWORD ACTUALLY DO?

// When we write:

const newUser = new CreateUser("Altaf", 25, 1994)

// JavaScript performs approximately these steps:

// STEP 1:
// Creates a new empty object.

// STEP 2:
// Connects the new object's prototype to CreateUser.prototype.

// STEP 3:
// Calls CreateUser with this pointing to the new object.

// STEP 4:
// Adds the properties through this.username, this.score and this.year.

// STEP 5:
// Automatically returns the new object.

// In simple words:

// new = Creates an object + connects prototype + sets this + returns the object.

// IMPORTANT:
// If a constructor explicitly returns another object, that object is returned instead.
// Returning a primitive does not replace the new object.

// 13. WHAT IS .call()?

// call() allows us to execute a function while deciding what this should refer to.

// Example:

function SetUsername(username) {

    this.username = username
}

function CreateAccount(username, email, password) {

    SetUsername.call(this, username)

    this.email = email
    this.password = password
}

const account1 = new CreateAccount(
    "Altaf",
    "altaf@gmail.com",
    "1234"
)

console.log(account1)

// WHY USE call()?

// Normally, calling SetUsername() separately would not automatically
// put its this.username property inside the new CreateAccount object.

// .call(this, username) means:

// Execute SetUsername.
// Set its this to the current CreateAccount object.
// Pass username as an argument.

// IMPORTANT:

// function.call(thisValue, argument1, argument2)

// call() executes the function immediately.

// apply() is similar, but accepts arguments in an array.

// bind() returns a new function with this permanently bound.

// Example:

function sayName() {
    console.log(this.username)
}

const person1 = {
    username: "Altaf"
}

sayName.call(person1) // Altaf

const boundFunction = sayName.bind(person1)

boundFunction() // Altaf

// 14. WHAT ARE CLASSES IN JAVASCRIPT?

// Classes provide a cleaner syntax for creating objects and implementing inheritance.

// JavaScript classes still use prototypes internally.

// They are not a completely different inheritance system.

// Example:

class User {

    constructor(username) {

        this.username = username
    }

    logme() {

        console.log(`Username is ${this.username}`)
    }
}

const user4 = new User("Altaf")

user4.logme()

// constructor() runs automatically when we create an object using new User().

// It initializes the object's properties.

// Methods written inside a class are generally stored on the class's prototype.

// IMPORTANT:
// Class methods are not copied separately into every instance.

// 15. WHAT IS extends?

// extends allows one class to inherit from another class.

// Parent class = Base class.
// Child class = Derived class.

class UserAccount {

    constructor(username) {

        this.username = username
    }

    logme() {

        console.log(`Username is ${this.username}`)
    }
}

class Teacher extends UserAccount {

    addCourses() {

        console.log(`New courses added by ${this.username}`)
    }
}

const teacher1 = new Teacher("Altaf")

teacher1.logme()
teacher1.addCourses()

// Teacher inherits logme() from UserAccount.

// extends = Inheritance between classes.

// 16. WHAT IS super?

// super is used inside a child class to access the parent class.

// Most commonly, super() calls the parent constructor.

// Example:

class UserParent {

    constructor(username) {

        this.username = username
    }

    login() {

        console.log(`${this.username} logged in`)
    }
}

class TeacherChild extends UserParent {

    constructor(username, email, password) {

        super(username)

        this.email = email
        this.password = password
    }
}

const teacher2 = new TeacherChild(
    "Altaf",
    "altaf@gmail.com",
    "12345"
)

console.log(teacher2)

// WHY super(username)?

// It calls the parent constructor.
// Parent constructor initializes username.

// IMPORTANT:

// 1. In a derived class constructor, super() must be called before using this.

// 2. super.method() can call a parent class method.

// 3. super() calls the parent constructor.


// 17. CLASS METHODS AND PROTOTYPE

// Your original example:

class UserClass {

    constructor(username, email, password) {

        this.username = username
        this.email = email
        this.password = password
    }

    encryptPassword() {

        return `${this.password}abc`
    }

    changeUsername() {

        return this.username.toUpperCase()
    }
}

const altaf3 = new UserClass("Altu", "altaf@gmail.com", "1234")

console.log(altaf3.encryptPassword())
console.log(altaf3.changeUsername())

// encryptPassword() and changeUsername() are shared through UserClass.prototype.
// This is why classes are connected to prototypes.

// 18. WHAT IS instanceof?

// instanceof checks whether a constructor's prototype exists in an object's prototype chain.

// Example:

class Animal {

}

class Dog extends Animal {

}

const myDog = new Dog()

console.log(myDog instanceof Dog)    // true
console.log(myDog instanceof Animal) // true
console.log(myDog instanceof Object) // true

// WHY TRUE FOR Animal?

// Because Dog extends Animal.
// So Animal.prototype exists in myDog's prototype chain.

// IMPORTANT:
// instanceof checks prototype-chain relationships.
// It does not simply compare the object's class name.

// 19. WHAT ARE PROPERTIES?

// Properties are values stored inside an object.

// Two common types:

// 1. Own properties = Directly belong to the object.
// 2. Inherited properties = Come from its prototype.

const employee = {

    name: "Altaf",
    salary: 30000
}

console.log(employee.name)
console.log(employee.salary)

// name and salary are own properties.

// toString() is inherited from Object.prototype.

// 20. HOW TO CHECK OWN PROPERTIES?

// Object.hasOwn() checks whether an object directly owns a property.

console.log(Object.hasOwn(employee, "name")) // true

// Object.keys() returns enumerable own property names.

console.log(Object.keys(employee))

// Object.getOwnPropertyNames() returns all own string property names,including non-enumerable properties.

console.log(Object.getOwnPropertyNames(employee))

// Object.getOwnPropertyDescriptor() gives details about a property.

console.log(
    Object.getOwnPropertyDescriptor(employee, "name")
)

// Property descriptors contain:
// value
// writable
// enumerable
// configurable

// Object.getOwnPropertyDescriptors() returns descriptors for all own properties.

console.log(Object.getOwnPropertyDescriptors(employee))


// 21. WHAT ARE STATIC PROPERTIES AND METHODS?

// static means a property or method belongs to the CLASS itself,not to individual objects created from that class.

// Example:

class MathHelper {

    static appName = "My Calculator"

    static add(a, b) {

        return a + b
    }
}

console.log(MathHelper.appName)
console.log(MathHelper.add(10, 20))

// You access static members using the class name.

// You cannot normally access them directly through an instance.

const calculator = new MathHelper()

console.log(calculator.appName) // undefined

// WHY USE STATIC?

// Useful for functionality that belongs to the class itself, rather than a particular object.

// Examples:
// Utility methods.
// Common configuration.
// Counters shared by a class.

// 22. CAN WE CHANGE const OBJECT PROPERTIES?

// YES!

// const prevents reassignment of the variable.
// It does not make the object completely unchangeable.

const userData = {

    username: "Altaf",
    age: 30
}

// Allowed:

userData.age = 31

userData.city = "Mumbai"

console.log(userData)

// NOT ALLOWED:

// userData = {} 

// Because we are trying to reassign the const variable.

// Remember:

// const object = Cannot reassign the object reference.
// Object properties = Can still be changed normally.

// 23. HOW TO MAKE OBJECT PROPERTIES UNCHANGEABLE?

// Object.freeze() prevents adding, deleting and changing
// existing own properties (shallowly).

const account = {

    username: "Altaf",
    age: 30
}

Object.freeze(account)

// These changes will not work in normal non-strict code.

account.age = 40
account.city = "Mumbai"

console.log(account)

// Object.seal():

// Prevents adding and deleting properties.
// Existing writable properties can still be changed.

// Example:

const profile = {

    username: "Altaf",
    age: 30
}

Object.seal(profile)

profile.age = 31 // Allowed

// profile.city = "Mumbai" // Not allowed

// Object.freeze() and Object.seal() are shallow.
// Nested objects can still be changed unless separately protected.

// 24. WHAT ARE GETTERS AND SETTERS?

// Getter = Reads a property.
// Setter = Changes a property.

// They allow us to control how a property is accessed or updated.

// Example:

class UserWithPassword {

    constructor(email, password) {

        this.email = email
        this.password = password
    }

    get password() {

        return this._password + "altu"
    }

    set password(value) {

        this._password = value
    }
}

const user5 = new UserWithPassword(
    "altaf@gmail.com",
    "abc"
)

console.log(user5.password)

// Output: abcal tu (without the space: abcaltu)

// HOW DOES IT WORK?

// When we create the object:

// this.password = "abc"

// JavaScript calls the setter.

// Setter stores the value inside _password.

// When we read:

// user5.password

// JavaScript calls the getter.

// Getter returns the modified value.

// IMPORTANT:

// _password is a naming convention meaning internal/private-like.
// It is NOT truly private.

// WHY USE GETTERS AND SETTERS?

// 1. Control how properties are read.
// 2. Validate values before storing them.
// 3. Modify values before returning them.
// 4. Protect internal implementation details.

// Do getter and setter ALWAYS have to be used together?

// NO.

// You can use only a getter.
// You can use only a setter.
// You can use both.

// Both are useful when you need to control reading AND writing.

// IMPORTANT:
// Avoid using the same property inside its own getter or setter.
// It can cause infinite recursion.

// Wrong:

// get password() {
//     return this.password
// }

// This calls the getter again and again.

// Correct:

// get password() {
//     return this._password
// }

// 25. GETTERS AND SETTERS USING OBJECTS

// Getters and setters are not limited to classes.

const userObject = {

    firstName: "Altaf",
    lastName: "Hussain",

    get fullName() {

        return `${this.firstName} ${this.lastName}`
    },

    set fullName(value) {

        const parts = value.split(" ")

        this.firstName = parts[0]
        this.lastName = parts[1]
    }
}

console.log(userObject.fullName)

userObject.fullName = "Altaf Khan"

console.log(userObject.firstName)
console.log(userObject.lastName)

// Notice:
// Getter is accessed like a property.
// Setter is also assigned like a property.

// We don't write:
// userObject.fullName()


// 26. GETTERS AND SETTERS USING Object.defineProperty()

// We can also create getters and setters using Object.defineProperty().

const personObject = {

    _age: 30
}

Object.defineProperty(personObject, "age", {

    get: function () {

        return this._age
    },

    set: function (value) {

        if (value >= 0) {

            this._age = value
        }
    }
})

console.log(personObject.age)

personObject.age = 31

console.log(personObject.age)

// defineProperty() lets us control property behaviour.

// It can also configure:
// writable
// enumerable
// configurable
// get
// set

// 27. PRIVATE PROPERTIES IN JAVASCRIPT

// Older JavaScript code often uses underscore (_) to indicate
// that a property should be treated as internal.

// Example:

class OldUser {

    constructor(password) {

        this._password = password
    }
}

// BUT:
// _password is NOT truly private.
// It can still be accessed from outside.

// Modern JavaScript provides PRIVATE FIELDS using #.

// Example:

class PrivateUser {

    #password

    constructor(username, password) {

        this.username = username
        this.#password = password
    }

    getPassword() {

        return this.#password
    }

    changePassword(newPassword) {

        this.#password = newPassword
    }
}

const privateUser = new PrivateUser("Altaf", "12345")

console.log(privateUser.username) // Altaf

console.log(privateUser.getPassword()) // 12345

// This will produce an error:

// console.log(privateUser.#password)

// WHY USE PRIVATE PROPERTIES?

// 1. Prevent direct external access.
// 2. Protect internal data.
// 3. Control how data is changed.
// 4. Avoid accidental modification.

// IMPORTANT:
// Private fields can only be accessed inside the class
// where they are declared, subject to JavaScript's
// private-field inheritance rules.

// 28. FUNCTION-BASED GETTERS AND SETTERS

// Getters and setters can also be defined on a constructor's prototype using Object.defineProperty().

function Person(name) {

    this._name = name
}

Object.defineProperty(Person.prototype, "name", {

    get() {

        return this._name
    },

    set(value) {

        this._name = value
    }
})

const person2 = new Person("Altaf")

console.log(person2.name)

person2.name = "Altumiya"

console.log(person2.name)

// Here:
// Getter and setter are shared through Person.prototype.

// 29. WHAT IS CALL STACK EXCEEDED?

// JavaScript executes function calls using the CALL STACK.

// Every function call creates an execution context.

// When a function calls another function,JavaScript adds another entry to the stack.

// When a function finishes,JavaScript removes its entry.

// Example of a problem:

// function test() {
//     test()
// }
//
// test()

// WHY ERROR?

// The function keeps calling itself.It never stops.

// The call stack keeps growing.
// Eventually JavaScript throws:

// RangeError: Maximum call stack size exceeded.

// HOW TO FIX IT?

// 1. Always provide a base condition in recursion.
// 2. Make sure recursion moves towards that condition.
// 3. Use a loop instead of recursion when appropriate.
// 4. Avoid unnecessary nested function calls.

// Correct recursion:

function countdown(number) {

    // Base condition: STOP when number reaches 0.

    if (number === 0) {

        return
    }

    console.log(number)

    countdown(number - 1)
}

countdown(5)

// Output:
// 5
// 4
// 3
// 2
// 1

// Another solution is using a loop:

for (let i = 5; i > 0; i--) {

    console.log(i)
}

// IMPORTANT:
// JavaScript does not provide a standard way to increase
// the maximum call stack size.
// Fix the recursion or use iteration.

// 30. FACTORY FUNCTION VS CONSTRUCTOR FUNCTION VS CLASS

// FACTORY FUNCTION:

// Creates and returns an object.
// Does not require new.
// Can use closures for private data.

// CONSTRUCTOR FUNCTION:

// Uses new to create objects.
// Uses this for object properties.
// Can share methods using prototype.

// CLASS:

// Cleaner syntax for creating objects.
// Uses constructor() for initialization.
// Supports extends and super.
// Uses prototypes internally.

// All three can be used to create objects.

// Choose the approach based on your application needs.

// 31. IMPORTANT PROTOTYPE RELATIONSHIPS

// Array.prototype
// Contains shared array methods such as push(), pop(), map().

// Object.prototype
// Contains common object methods such as toString().

// Function.prototype
// Contains shared function methods such as call(), apply()
// and bind().

// Constructor.prototype
// Provides the prototype used by objects created with new.

// __proto__
// An older accessor for an object's internal prototype.
// Prefer Object.getPrototypeOf() and Object.setPrototypeOf().

// prototype
// A property found on many constructor functions.
// Used as the prototype of objects created through new.

// IMPORTANT DIFFERENCE:

// __proto__ = Refers to an object's prototype (legacy accessor).
// prototype = A property on constructor functions.

// Example:

function Example() {

}

const example = new Example()

console.log(example.__proto__ === Example.prototype) // true

// Better modern way:

console.log(
    Object.getPrototypeOf(example) === Example.prototype
) // true

// 32. COMPLETE PROTOTYPE CHAIN EXAMPLE

function Human(name) {

    this.name = name
}

Human.prototype.walk = function () {

    console.log(`${this.name} is walking`)
}

function Developer(name, language) {

    Human.call(this, name)

    this.language = language
}

// Connect Developer.prototype to Human.prototype.

Developer.prototype = Object.create(Human.prototype)

// Restore the constructor reference.

Developer.prototype.constructor = Developer

Developer.prototype.code = function () {

    console.log(`${this.name} is coding in ${this.language}`)
}

const developer = new Developer("Altaf", "JavaScript")

developer.walk()
developer.code()

console.log(developer instanceof Developer) // true
console.log(developer instanceof Human)     // true

// HOW DOES IT WORK?

// 1. Human creates the name property.
// 2. Developer calls Human using call().
// 3. Object.create() connects the prototypes.
// 4. Developer inherits walk().
// 5. Developer adds its own code() method.
// 6. The developer object can access both methods.

// This is called PROTOTYPE-BASED INHERITANCE.

// 33. IMPORTANT THINGS TO REMEMBER

// 1. JavaScript uses prototypes for inheritance.

// 2. Objects can inherit properties and methods from other objects.

// 3. Prototype chaining is the process of searching
//    for properties through the prototype chain.

// 4. Functions are objects that can also be executed.

// 5. Object.prototype is the end of the normal object prototype chain.
//    Its own prototype is null.

// 6. Factory functions create and return objects.

// 7. Constructor functions create objects using new.

// 8. new creates an object, connects its prototype,
//    binds this and returns the object.

// 9. call() executes a function with a specified this value.

// 10. Classes provide cleaner syntax for prototype-based inheritance.

// 11. constructor() initializes class instances.

// 12. extends creates inheritance between classes.

// 13. super() calls the parent constructor.

// 14. instanceof checks prototype-chain relationships.

// 15. Static properties belong to the class itself,
//     not individual instances.

// 16. Getters control reading a property.

// 17. Setters control changing a property.

// 18. # creates genuinely private class fields.

// 19. const prevents reassignment, not modification of object properties.

// 20. Object.freeze() prevents modification of an object
//     at the top level.

// 21. Object.getOwnPropertyNames() returns own string property names.

// 22. Object.getPrototypeOf() checks an object's prototype.

// 23. Maximum call stack errors usually happen because of
//     uncontrolled recursion or excessive function calls.

// 24. Always use a base condition in recursive functions.
