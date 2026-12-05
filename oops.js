// 1. WHAT IS OOP (OBJECT-ORIENTED PROGRAMMING)?
// OOP = A way of writing code using objects.

// An object stores related data (properties) and functions (methods) together in one place.

// Example:
// A user has:
// - username
// - loginCount
// - signedIn
// - getUserDetails()

// WHY OOP?
// - Organizes code.
// - Avoids repeating the same code.
// - Makes large applications easier to manage.
// - Allows us to create multiple objects using one blueprint.

// 2. OBJECT, PROPERTIES AND METHODS

const user = {
    username: "altaf",        // Property = data stored in an object.
    loginCount: 8,             // Property
    signedIn: true,            // Property

    getUserDetails: function() {  // Method = function inside an object.

        // 'this' refers to the current object.
        console.log(this.username);
        console.log(this);
    }
};

// Access properties:
console.log(user.username);

// Call methods:
user.getUserDetails();

// IMPORTANT:
// Property = What an object HAS (data).
// Method   = What an object DOES (function).

// 3. WHY DO WE NEED A CONSTRUCTOR FUNCTION?
// Imagine creating 100 users.

// Without a constructor, we would need to create 100 separate objects manually.

// A constructor function acts as a BLUEPRINT. It creates multiple objects with the same structure.

function User(username, loginCount, isLoggedIn) {

    // 'this' refers to the NEW object being created.

    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    this.greeting = function() {
        console.log(`Welcome ${this.username}`);
    };

    // Returning 'this' is optional when using 'new'.
    return this;
}

// 4. WHAT IS new? (INSTANCE CREATION)
// 'new' creates a new object using a constructor function.

const userOne = new User("hitesh", 12, true);

const userTwo = new User("ChaiAurCode", 11, false);

// What happens internally when we use 'new'?

// STEP 1: A new empty object is created.
// STEP 2: The constructor's 'this' points to that object.
// STEP 3: Properties and methods are added to that object.
// STEP 4: The new object is returned automatically.

// Without 'new', 'this' will NOT refer to a newly created object.

// userOne and userTwo are separate objects.
// Changing userOne does not automatically change userTwo.

// INSTANCE = An object created from a constructor or class.

// User = Blueprint.
// userOne = Instance.
// userTwo = Another Instance.

console.log(userOne);
console.log(userTwo);

// 5. WHAT IS constructor?
// Every object has a constructor reference through its prototype.

// In our example:

console.log(userOne.constructor);

// Output: User function

// It tells us which constructor function created the object.
// It is a reference, not a special creation method.

// 6. WHAT IS PROTOTYPE?
// Prototype is an object from which another object can inherit properties and methods.

// JavaScript uses prototypes for inheritance.

// Example:

User.prototype.sayHello = function() {
    console.log(`Hello ${this.username}`);
};

// Both instances can use the same method.

userOne.sayHello(); // Hello hitesh
userTwo.sayHello(); // Hello ChaiAurCode

// WHY PROTOTYPE?
// Instead of creating a separate copy of sayHello() inside every user object, both objects share the method.

// This saves memory when creating many objects.

// IMPORTANT:
// JavaScript is prototype-based.
// Classes also use prototypes internally.

// 7. WHAT ARE CLASSES?

// A class is a cleaner, modern syntax for creating objects.
//It works with JavaScript's prototype system.

class Student {

    constructor(username, age) {
        this.username = username;
        this.age = age;
    }

    greeting() {
        console.log(`Welcome ${this.username}`);
    }
}

// Create instances using new:

const studentOne = new Student("Ali", 22);

studentOne.greeting();

// constructor() runs automatically when we use new.

// IMPORTANT:
// Class = Blueprint.
// constructor() = Initializes object properties.
// new = Creates an instance.
// this = Refers to the newly created instance.


// 8. FOUR PILLARS OF OOP
// 1. ENCAPSULATION
// Keeping related data and methods together.
// Also controlling access to data.

// Example: A bank account keeps its balance private.
// Outside code cannot directly change its private balance.

class BankAccount {
    #balance = 1000;

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();

console.log(account.getBalance());

// 2. INHERITANCE
// One class can receive properties and methods
// from another class.

// Example: Admin inherits everything from User.

class Admin extends Student {

    deleteUser() {
        console.log("User deleted");
    }
}

const admin = new Admin("Hitesh", 30);

admin.greeting();  // Inherited method.
admin.deleteUser();

// 3. POLYMORPHISM
// Same method name, different behaviour.

// Example:

class Animal {
    sound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Cat meows");
    }
}

const dog = new Dog();
const cat = new Cat();

dog.sound(); // Dog barks
cat.sound(); // Cat meows

// Same method name: sound()
// Different behaviour depending on the object.

// 4. ABSTRACTION
// Showing only necessary functionality and hiding internal implementation.

// Example:
// You use an ATM to withdraw money.
// You don't need to understand its internal banking process.

// In JavaScript, abstraction can be achieved using classes, methods and controlled interfaces.
// JavaScript also supports abstract-like classes through conventions (it has no native abstract keyword).

// 9. WHAT IS instanceof?
// instanceof checks whether an object has a particular
// constructor's prototype in its prototype chain.

console.log(userOne instanceof User); // true

console.log(studentOne instanceof Student); // true

console.log(admin instanceof Student); // true

// Admin extends Student, so admin is also an instance
// of Student.

// 10. QUICK REVISION

// OOP          = Programming using objects.

// Object       = Collection of related data and methods.

// Property     = Data inside an object.

// Method       = Function inside an object.

// Constructor  = Function used to initialize new objects.

// new          = Creates a new object (instance).

// this         = Refers to the current object/context.

// Instance     = Object created from a constructor or class.

// Prototype    = Object used for sharing and inheriting methods.

// Class        = Modern syntax for creating objects.

// Inheritance  = One class receives features from another.

// Encapsulation = Bundling data and methods + controlling access.

// Polymorphism = Same method, different behaviour.

// Abstraction  = Hiding implementation details.

// instanceof   = Checks the prototype chain.

// MOST IMPORTANT THING TO REMEMBER

// Constructor/Class = Blueprint.
// Object/Instance   = Actual thing created.
// Properties        = Data.
// Methods           = Actions.
// Prototype         = Shared methods and inheritance.
// new               = Creates a new instance.
// this              = Refers to the current object.
// 
// JavaScript uses PROTOTYPAL INHERITANCE.
// Classes are built on top of the prototype system.
