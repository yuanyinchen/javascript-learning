
/**
 * Topic: Debounce
 *
 * Concepts covered:
 * - Higher-order functions
 * - Closures
 * - Rest parameters
 * - Function.prototype.apply()
 * - Dynamic this binding
 * - Arrow functions and lexical this
 * - setTimeout() and clearTimeout()
 * - Event Loop and Task Queue
 */

function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// ==================================================
// Test: Debounce, this binding, and argument forwarding
// ==================================================

const user = {
  name: "Alice",

  search(keyword, limit) {
    console.log(this.name, keyword, limit);
  },
};

user.debouncedSearch = debounce(user.search, 500);

user.debouncedSearch("J", 10);
user.debouncedSearch("JS", 20);
user.debouncedSearch("JavaScript", 30);

// Expected output after approximately 500ms:
// Alice JavaScript 30

/*
====================================================
NOTES
====================================================

1. WHAT IS DEBOUNCE?
----------------------------------------------------
Debounce is a technique that delays function execution
until the function has not been called for a specified
period of time.

Every new call cancels the previous timer and starts
a new timer.

Example:

  Call 1 -> Start timer
  Call 2 -> Cancel timer 1, start timer 2
  Call 3 -> Cancel timer 2, start timer 3
  Wait   -> Execute the original function

Only the last call is executed when all calls occur
within the specified delay.

This implementation is called trailing-edge debounce.


2. WHY USE DEBOUNCE?
----------------------------------------------------
Debounce prevents unnecessary function execution.

Common use cases:

- Search input and autocomplete
- API requests triggered by user input
- Automatic form saving
- Real-time form validation
- Window resize handling

Example:

Without debounce:
Typing "JavaScript" may trigger 10 API requests.

With debounce:
Only one request is triggered if the user types
continuously and then stops for the specified delay.

Debounce controls function execution, not the
frequency of browser events.


3. HIGHER-ORDER FUNCTION
----------------------------------------------------
A higher-order function is a function that:

- Accepts another function as an argument, or
- Returns another function.

debounce() does both.

  function debounce(fn, delay) {
    return function (...args) {
      // ...
    };
  }

fn is the original function.
The returned function is a wrapper around fn.

Calling debounce() creates the wrapper.
It does not immediately execute fn.

  const wrapped = debounce(search, 500);

Calling wrapped() starts the debounce process.


4. CLOSURE
----------------------------------------------------
A closure allows a function to access variables from
its outer lexical environment, even after the outer
function has finished executing.

  function debounce(fn, delay) {
    let timer;

    return function (...args) {
      // Access fn, delay, and timer
    };
  }

After debounce() returns, its execution context is
removed from the Call Stack.

However, the returned function still has access to:

  fn
  delay
  timer

These bindings remain accessible through the closure.

Every call to the same wrapper shares the same timer.

This is essential because a new call must be able to
cancel the timer created by the previous call.

Each separate call to debounce() creates its own
independent lexical environment and timer.

  const f1 = debounce(search, 500);
  const f2 = debounce(search, 1000);

f1 and f2 do not share their timers.


5. WHY USE LET FOR TIMER?
----------------------------------------------------
  let timer;

The timer variable stores the value returned by
setTimeout().

In browsers, setTimeout() returns a timer ID.
In Node.js, it returns a Timeout object.

Every new call may replace the previous timer:

  timer = setTimeout(...);

Therefore, timer must be reassignable.

Using const would prevent reassignment.


6. CLEARTIMEOUT()
----------------------------------------------------
  clearTimeout(timer);

clearTimeout() cancels a previously scheduled timer
that has not yet executed.

On the first call, timer is undefined.

  clearTimeout(undefined);

This is harmless.

On subsequent calls, timer contains the value returned
by the previous setTimeout() call.

Canceling the previous timer prevents its callback
from executing if it has not already started.


7. SETTIMEOUT()
----------------------------------------------------
  timer = setTimeout(() => {
    fn.apply(this, args);
  }, delay);

setTimeout() accepts a callback function and a delay
in milliseconds.

It schedules the callback and returns immediately.

It does NOT block the JavaScript Call Stack.

The returned timer ID or Timeout object is saved so
that the timer can be canceled later.

Important:

  setTimeout(callback, 500);

does not guarantee execution at exactly 500ms.

The callback must wait until the timer becomes
eligible and the runtime can execute it.


8. REST PARAMETERS
----------------------------------------------------
  return function (...args) {

Rest parameters collect arguments into an array.

Examples:

  wrapped("J", 10);
  args = ["J", 10];

  wrapped("JavaScript", 30);
  args = ["JavaScript", 30];

The debounce wrapper does not know how many arguments
the original function expects.

Rest parameters allow the wrapper to accept any
number of arguments.

The collected arguments are later forwarded to the
original function.

Rest syntax collects arguments:

  function test(...args) {}

Spread syntax expands arguments:

  test(...args);

Both use three dots, but their purposes differ.


9. FUNCTION.PROTOTYPE.APPLY()
----------------------------------------------------
  fn.apply(this, args);

apply() is a method inherited from Function.prototype.

Syntax:

  fn.apply(thisArg, argsArray);

It performs two operations:

  1. Calls the original function.
  2. Specifies its this binding and passes arguments
     from an array.

Example:

  function add(a, b) {
    return a + b;
  }

  add.apply(null, [10, 20]);

For this function, the result is equivalent to:

  add(10, 20);

apply() expects an array or an array-like object as
its second argument.

Correct:

  fn.apply(this, args);

Incorrect for general argument forwarding:

  fn.apply(this, ...args);

Do not spread args when using apply().


10. APPLY VS CALL VS BIND
----------------------------------------------------
All three methods are defined on Function.prototype.

apply():
  fn.apply(user, [10, 20]);

call():
  fn.call(user, 10, 20);

bind():
  const bound = fn.bind(user, 10, 20);
  bound();

apply() and call() execute the function immediately.

bind() returns a new function without immediately
executing it.

For an argument array, these two are equivalent:

  fn.apply(this, args);
  fn.call(this, ...args);

Remember:

  apply -> array
  call  -> individual arguments
  bind  -> new function


11. DYNAMIC THIS BINDING
----------------------------------------------------
Consider the following object:

  const user = {
    name: "Alice",

    search(keyword, limit) {
      console.log(this.name, keyword, limit);
    }
  };

When called as an object method:

  user.search("JavaScript", 30);

this refers to user.

However:

  const fn = user.search;
  fn("JavaScript", 30);

The original user binding is lost.

Passing a method as a function argument does not
automatically preserve its this binding.

  debounce(user.search, 500);

The debounce function receives the original function,
but not an automatically bound user object.


12. WHY RETURN A REGULAR FUNCTION?
----------------------------------------------------
  return function (...args) {

A regular function receives its this binding based
on how it is called.

When we call:

  user.debouncedSearch("JavaScript", 30);

the wrapper's this refers to user.

If we returned an arrow function instead:

  return (...args) => {
    // ...
  };

it would not receive this from user.debouncedSearch().

Arrow functions inherit this from their surrounding
lexical environment.

Therefore, a regular function is used as the outer
wrapper to preserve the caller's dynamic this.


13. WHY USE AN ARROW FUNCTION INSIDE SETTIMEOUT?
----------------------------------------------------
  setTimeout(() => {
    fn.apply(this, args);
  }, delay);

The arrow function does not have its own this binding.

It inherits this from the surrounding regular
wrapper function.

The wrapper's this is user.

Therefore, the timer callback can still access user
through this, even after the wrapper has returned.

If a regular function were used as the timer callback:

  setTimeout(function () {
    fn.apply(this, args);
  }, delay);

this would depend on how the runtime invokes the
timer callback, rather than the original caller.

That would lose the intended user binding.

The combination is intentional:

  Regular function -> receives dynamic this
  Arrow function   -> preserves lexical this
  apply()          -> forwards this to fn


14. WHY NOT JUST CALL FN(...ARGS)?
----------------------------------------------------
  fn(...args);

This correctly forwards the arguments, but does not
preserve the original caller's this binding.

If fn does not depend on this, it may work perfectly.

However, our search() method requires:

  this.name

Therefore:

  fn.apply(this, args);

is more suitable for a general-purpose debounce
implementation.

Also note:

  fn(this, ...args);

does NOT set the function's this binding.

It passes this as an ordinary first argument.


15. EVENT LOOP AND CALL STACK
----------------------------------------------------
When the wrapper is called:

  1. The wrapper enters the Call Stack.
  2. clearTimeout() cancels the previous timer.
  3. setTimeout() schedules a new timer.
  4. The wrapper finishes and leaves the Call Stack.
  5. The runtime manages the timer.
  6. When the timer becomes eligible, its callback
     waits for execution.
  7. The Event Loop allows the callback to execute.
  8. fn.apply(this, args) calls the original function.

A setTimeout callback is a task (often called a
macrotask), not a Promise microtask.

The timer callback does not occupy the Call Stack
while waiting.

Closures preserve access to the required variables
until the callback executes or is canceled.


16. COMPLETE EXECUTION FLOW
----------------------------------------------------
First call:

  user.debouncedSearch("J", 10);

  this  = user
  args  = ["J", 10]
  timer = Timer 1

Second call:

  user.debouncedSearch("JS", 20);

  Cancel Timer 1
  this  = user
  args  = ["JS", 20]
  timer = Timer 2

Third call:

  user.debouncedSearch("JavaScript", 30);

  Cancel Timer 2
  this  = user
  args  = ["JavaScript", 30]
  timer = Timer 3

After approximately 500ms:

  Timer 3 callback executes.

  fn.apply(user, ["JavaScript", 30]);

This has the same intended effect as:

  user.search("JavaScript", 30);

Output:

  Alice JavaScript 30


17. WHAT DOES THIS TEST VERIFY?
----------------------------------------------------
The expected output verifies three things:

  Alice      -> Correct this binding
  JavaScript -> Correct argument forwarding
  30         -> Multiple arguments are preserved

Only one output verifies that the previous two
scheduled callbacks were successfully canceled.


18. DEBOUNCE VS THROTTLE
----------------------------------------------------
Debounce:
Wait until repeated calls stop for a specified time.

Throttle:
Limit how frequently a function can execute.

Debounce is suitable for search input.

Throttle is suitable for continuously triggered
events that require periodic processing.

Normal browser scrolling does not require throttle.
Only JavaScript work triggered by scrolling might
need optimization.


19. IMPLEMENTATION LIMITATIONS
----------------------------------------------------
This is a basic educational implementation.

It supports:

  - Trailing-edge execution
  - Argument forwarding
  - Dynamic this preservation
  - Independent timers for each wrapper

It does not support:

  - Leading-edge execution
  - cancel() or flush() methods
  - maxWait
  - Returning the delayed function's result

For production applications, consider a mature
utility library or a suitable framework-specific hook.


20. KEY TAKEAWAY
----------------------------------------------------
Debounce is not a special JavaScript language feature.

It combines existing JavaScript concepts:

  Higher-order functions
  + Closures
  + Rest parameters
  + Dynamic this
  + Arrow functions
  + apply()
  + Timers
  + Event Loop

The wrapper preserves the original function's
arguments and this binding while controlling
when that function executes.

====================================================
*/

