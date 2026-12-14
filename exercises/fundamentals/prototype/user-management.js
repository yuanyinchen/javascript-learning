"use strict";

// ========================================
// User Management
// Topics: Constructor, Prototype, Static Methods,
//         this, bind(), and Prototype Shadowing
// ========================================

// 1. Constructor function

function User(name, role = "member") {
  this.name = name;
  this.role = role;
}

// 2. Prototype methods

User.prototype.sayHi = function () {
  return `Hi, ${this.name}!`;
};

User.prototype.describe = function () {
  const article = this.role === "admin" ? "an" : "a";

  return `${this.name} is ${article} ${this.role}`;
};

// 3. Static factory method

User.createGuest = function () {
  return new User("Guest", "guest");
};

// ========================================
// Test A: Constructor and Default Parameters
// ========================================

const alice = new User("Alice", "admin");
const bob = new User("Bob");

console.log(alice.name); // Alice
console.log(alice.role); // admin

console.log(bob.name);   // Bob
console.log(bob.role);   // member

// ========================================
// Test B: Prototype Methods
// ========================================

console.log(alice.sayHi());    // Hi, Alice!
console.log(alice.describe()); // Alice is an admin

console.log(bob.sayHi());      // Hi, Bob!
console.log(bob.describe());   // Bob is a member

// ========================================
// Test C: Static Method
// ========================================

const guest = User.createGuest();

console.log(guest.name);       // Guest
console.log(guest.role);       // guest
console.log(guest.sayHi());    // Hi, Guest!
console.log(guest.describe()); // Guest is a guest

// ========================================
// Test D: Prototype Chain and Own Properties
// ========================================

// Prototype methods are shared.
console.log(alice.sayHi === bob.sayHi);
// true

console.log(alice.hasOwnProperty("name"));
// true

console.log(alice.hasOwnProperty("sayHi"));
// false

console.log(Object.getPrototypeOf(alice) === User.prototype);
// true

console.log(alice instanceof User);
// true

console.log(guest instanceof User);
// true

console.log(typeof alice.createGuest);
// undefined

// ========================================
// Test E: this and bind()
// ========================================

// A normal method call preserves this.
console.log(guest.sayHi());
// Hi, Guest!

// Extracting a method only copies the function reference.
const fn = guest.sayHi;

// An independent function call loses the original this.
// fn(); // TypeError in strict mode

// bind() returns a new function with a bound this.
const boundFn = fn.bind(guest);

console.log(boundFn());
// Hi, Guest!

// call() and apply() invoke the function immediately.
console.log(fn.call(alice));
// Hi, Alice!

console.log(fn.apply(bob));
// Hi, Bob!

// ========================================
// Test F: Prototype Shadowing
// ========================================

alice.sayHi = function () {
  return "Hello from Alice!";
};

console.log(alice.sayHi());
// Hello from Alice!

console.log(bob.sayHi());
// Hi, Bob!

console.log(alice.sayHi === bob.sayHi);
// false

console.log(alice.hasOwnProperty("sayHi"));
// true

// Remove the own property.
delete alice.sayHi;

console.log(alice.sayHi());
// Hi, Alice!

console.log(alice.sayHi === bob.sayHi);
// true

// ========================================
// Test G: Regular Functions vs Arrow Functions
// ========================================

User.prototype.testThis = function () {
  const normal = function () {
    return this;
  };

  const arrow = () => {
    return this;
  };

  console.log(this === alice);
  // true

  console.log(normal() === alice);
  // false

  console.log(arrow() === alice);
  // true

  console.log(arrow.call(bob) === alice);
  // true
};

alice.testThis();

// ========================================
// Learning Notes
// ========================================

// 1. Constructor Functions
//
// - A regular function can be used as a constructor
//   when called with the new keyword.
// - new creates a new object and links its prototype
//   to the constructor's prototype property.
// - Inside the constructor, this refers to
//   the newly created object.
// - Capitalizing constructor names is a convention,
//   not a language requirement.

// 2. Default Parameters
//
// - A default parameter is used when the argument
//   is omitted or explicitly set to undefined.
// - Example:
//   function User(name, role = "member") {}

// 3. Prototype Methods
//
// - Prototype methods are defined on User.prototype.
// - Instances share these methods through
//   the prototype chain.
// - They are not own properties of the instances
//   unless explicitly assigned to them.
// - A prototype method is simply an object property
//   whose value is a function.
//
// Syntax:
// User.prototype.method = function () {};

// 4. Static Methods
//
// - Static methods belong to the constructor itself.
// - Instances do not inherit static methods.
// - Static methods do not require class syntax.
// - Functions are objects and can have their own
//   properties and methods.
// - Calling a static method does not automatically
//   create a new instance.
//
// Syntax:
// User.method = function () {};

// 5. Factory Methods
//
// - A factory method creates and returns an object.
// - A static factory method may use new to create
//   an instance of its constructor.
//
// Example:
// User.createGuest = function () {
//   return new User("Guest", "guest");
// };

// 6. The this Keyword
//
// - In regular functions, this is determined by
//   how the function is called.
//
// alice.sayHi()       -> this refers to alice.
// User.createGuest()  -> this refers to User.
// new User("Alice")   -> this refers to a new object.
// fn()                -> this is undefined in strict mode.
//
// - Static methods and prototype methods follow
//   the same this-binding rules.

// 7. Function References vs Function Calls
//
// - alice.sayHi refers to the function itself.
// - alice.sayHi() executes the function and
//   returns its result.
// - Assigning a method to a variable does not
//   preserve its original receiver.
//
// Example:
// const fn = alice.sayHi;
// fn(); // TypeError in strict mode

// 8. bind(), call(), and apply()
//
// - bind() returns a new function with a bound this.
// - call() immediately invokes a function with
//   a specified this and individual arguments.
// - apply() immediately invokes a function with
//   a specified this and array-like arguments.
//
// Examples:
// fn.bind(alice)();
// fn.call(alice, arg1, arg2);
// fn.apply(alice, [arg1, arg2]);
//
// - Normal method calls do not require bind().

// 9. Arrow Functions
//
// - Arrow functions do not have their own this.
// - They resolve this from the enclosing
//   lexical scope.
// - call(), apply(), and bind() cannot change
//   an arrow function's this binding.
// - Arrow functions cannot be used as constructors.
// - Avoid arrow functions for prototype methods
//   that require dynamic this binding.

// 10. Callback Functions
//
// - JavaScript functions are first-class values.
// - Functions can be assigned to variables,
//   passed as arguments, and returned from functions.
// - Passing a method as a callback may cause
//   the loss of its original this binding.
//
// Example:
// setTimeout(alice.sayHi, 1000);
//
// Solutions:
// setTimeout(alice.sayHi.bind(alice), 1000);
// setTimeout(() => alice.sayHi(), 1000);
//
// - A wrapper function preserves the receiver
//   by performing a normal method call.
// - This wrapper does not depend on lexical this.
// - A regular wrapper function also works.

// 11. Prototype Chain
//
// - JavaScript searches an object's own properties
//   before searching its prototype chain.
// - Object.getPrototypeOf() returns the object's
//   immediate prototype.
// - hasOwnProperty() checks whether a property
//   belongs directly to the object.
// - Object.hasOwn() is a modern alternative.
// - instanceof normally checks whether a constructor's
//   prototype appears in an object's prototype chain.
//
// Prototype chain:
//
// alice
//   -> User.prototype
//     -> Object.prototype
//       -> null

// 12. Prototype Shadowing
//
// - An own property can shadow an inherited property.
// - Assigning alice.sayHi creates an own property
//   without changing User.prototype.sayHi.
// - Other instances are not affected.
// - Deleting the own property makes the inherited
//   property accessible again.

// 13. Template Literals
//
// - Template literals use backticks (`),
//   not single or double quotes.
// - ${expression} inserts the evaluated expression.
//
// Example:
// return `Hi, ${this.name}!`;
//
// Equivalent:
// return "Hi, " + this.name + "!";

// ========================================
// Key Takeaways
// ========================================
//
// 1. Functions are objects in JavaScript.
// 2. Prototype methods are shared by instances.
// 3. Static methods belong to the constructor.
// 4. Regular function this depends on the call site.
// 5. Arrow function this depends on lexical scope.
// 6. bind() preserves a specified this binding.
// 7. Own properties take precedence over
//    inherited properties.
//
// ========================================
