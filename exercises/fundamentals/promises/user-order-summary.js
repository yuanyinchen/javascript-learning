/**
 * Exercise: User Order Summary
 *
 * Topics:
 * - Promise constructor
 * - resolve() and reject()
 * - setTimeout()
 * - Synchronous and asynchronous execution
 * - Promise chaining
 * - Promise.all()
 * - Error propagation
 * - Array destructuring
 * - Array.find()
 * - Array.filter()
 * - Array.reduce()
 *
 * Run:
 * node user-order-summary.js
 */

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const orders = [
  { id: 101, userId: 1, amount: 100 },
  { id: 102, userId: 1, amount: 200 },
  { id: 103, userId: 2, amount: 300 }
];


// ========================================
// 1. Get a user by ID
// ========================================

function getUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = users.find(
        user => user.id === userId
      );

      if (result === undefined) {
        reject(new Error("User not found"));
      } else {
        resolve(result);
      }
    }, 1000);
  });
}


// ========================================
// 2. Get all orders belonging to a user
// ========================================

function getOrders(userId) {
  return new Promise(resolve => {
    setTimeout(() => {
      const result = orders.filter(
        order => order.userId === userId
      );

      resolve(result);
    }, 500);
  });
}


// ========================================
// 3. Generate a user order summary
// ========================================

function getUserSummary(userId) {
  return Promise.all([
    getUser(userId),
    getOrders(userId)
  ]).then(([user, userOrders]) => {

    const total = userOrders.reduce((acc, order) => {
      return acc + order.amount;
    }, 0);

    return {
      id: user.id,
      name: user.name,
      orderCount: userOrders.length,
      totalAmount: total
    };
  });
}


// ========================================
// 4. Test getUser()
// ========================================

console.log("A");

getUser(2)
  .then(user => console.log(user.name))
  .catch(error => console.log(error));

getUser(3)
  .then(user => console.log(user.name))
  .catch(error => console.log(error));

console.log("B");


// ========================================
// 5. Test getOrders()
// ========================================

getOrders(1)
  .then(result => console.log(result));

getOrders(2)
  .then(result => console.log(result));

getOrders(3)
  .then(result => console.log(result));


// ========================================
// 6. Test getUserSummary()
// ========================================

getUserSummary(1)
  .then(summary => console.log(summary))
  .catch(error => console.log(error.message));

getUserSummary(2)
  .then(summary => console.log(summary))
  .catch(error => console.log(error.message));

getUserSummary(3)
  .then(summary => console.log(summary))
  .catch(error => console.log(error.message));


/*

==========================================
LEARNING NOTES
==========================================


1. THE PROMISE CONSTRUCTOR
------------------------------------------

Promise is a built-in JavaScript constructor.

Syntax:

  new Promise((resolve, reject) => {
    // Perform an operation
  });

The Promise constructor accepts ONE function
as its argument. This function is called the
executor function.

The executor receives two functions:

  resolve
  reject

These functions are provided automatically
by the JavaScript runtime.

The executor itself runs synchronously when
the Promise is constructed.

However, asynchronous operations can be
scheduled inside the executor.

For example:

  const p = new Promise(resolve => {
    setTimeout(() => {
      resolve(100);
    }, 1000);
  });

The Promise is created immediately.

The timer callback executes later.

A Promise does not automatically make its
executor asynchronous.


2. PROMISE STATES
------------------------------------------

A Promise has three possible states:

  pending
  fulfilled
  rejected

A newly created Promise starts as pending.

For ordinary non-Promise values:

  resolve(value)

changes the Promise to fulfilled and stores
the fulfillment value.

  reject(reason)

changes the Promise to rejected and stores
the rejection reason.

Once a Promise is fulfilled or rejected,
its state cannot change again.

Internally, a Promise has internal slots
such as:

  [[PromiseState]]
  [[PromiseResult]]

These internal slots cannot be accessed
directly as normal object properties.

The result is accessed through:

  .then()
  .catch()
  await

Note:

If resolve() receives another Promise or
thenable, the resulting Promise adopts its
eventual outcome rather than necessarily
becoming fulfilled immediately.


3. RESOLVE AND REJECT
------------------------------------------

Both resolve and reject are functions.

For example:

  resolve(result);

fulfills the Promise with the result when
result is an ordinary value.

  reject(new Error("User not found"));

rejects the Promise with an Error object.

Calling reject() does not directly throw
an exception in the current call stack.

It rejects the Promise, allowing rejection
handlers to process the error later.

The executor can declare only resolve
if reject is not needed:

  new Promise(resolve => {
    resolve(100);
  });

The first argument is always resolve.
The second argument is reject.


4. SYNCHRONOUS VS ASYNCHRONOUS EXECUTION
------------------------------------------

Consider:

  console.log("A");

  getUser(2)
    .then(user => console.log(user.name));

  console.log("B");

Expected output:

  A
  B
  Bob

getUser(2) immediately returns a Promise.

It does not wait for setTimeout() to finish.

JavaScript continues executing the remaining
synchronous code.

After the timer becomes ready, its callback
can execute and resolve the Promise.

The registered .then() callback then runs
as a microtask.

This is why B is printed before Bob.

setTimeout() schedules a callback.
It does not block the JavaScript call stack.

Also, a timeout of 1000 milliseconds is not
a guarantee of exact execution time.

The callback may execute later if the
event loop is busy.


5. PROMISE.THEN()
------------------------------------------

.then() is an instance method inherited
from Promise.prototype.

Syntax:

  promise.then(onFulfilled, onRejected);

The first callback handles fulfillment.
The second callback handles rejection.

For example:

  getUser(2).then(user => {
    console.log(user.name);
  });

The user parameter receives the fulfillment
value passed to resolve().

The name of the parameter is arbitrary.

These are equivalent:

  .then(user => console.log(user.name))

  .then(result => console.log(result.name))

Important:

.then() always returns a NEW Promise.

It does not return the original Promise.

The returned Promise allows additional
.then() calls to be chained.


6. RETURN VALUES IN PROMISE CHAINS
------------------------------------------

The return value of a .then() callback
determines the outcome of the new Promise.

Example:

  Promise.resolve(100)
    .then(value => {
      return value * 2;
    })
    .then(result => {
      console.log(result);
    });

Output:

  200

The first callback returns 200.

The Promise returned by the first .then()
is fulfilled with 200.

The next .then() receives that value.

There are four important cases:

A. Return an ordinary value:

   .then(() => 100)

   The new Promise fulfills with 100.

B. Return nothing:

   .then(() => {
     console.log("Hello");
   })

   The new Promise fulfills with undefined.

C. Return another Promise:

   .then(() => getOrders(1))

   The new Promise adopts the eventual
   outcome of the returned Promise.

D. Throw an error:

   .then(() => {
     throw new Error("Failed");
   })

   The new Promise becomes rejected.

Returning a Promise is essential when
the next step depends on its result.


7. PROMISE.CATCH()
------------------------------------------

.catch() handles Promise rejections.

Example:

  getUser(3)
    .then(user => console.log(user.name))
    .catch(error => console.log(error));

.catch(handler) is equivalent to:

  .then(undefined, handler);

If getUser(3) rejects, the fulfillment
callback is skipped.

The rejection propagates through the chain
until it reaches a rejection handler.

.catch() also returns a new Promise.

If the catch callback returns normally,
the new Promise becomes fulfilled.

If the catch callback throws an error,
the new Promise becomes rejected.

A rejected Promise without a rejection
handler may cause an unhandled rejection.


8. ERROR OBJECT VS ERROR.MESSAGE
------------------------------------------

Consider:

  const error = new Error("User not found");

An Error object normally provides:

  error.name
  error.message
  error.stack

For example:

  console.log(error.name);

Output:

  Error

  console.log(error.message);

Output:

  User not found

In Node.js:

  console.log(error);

normally prints the error message and
its stack trace.

  console.log(error.message);

prints only the message.

The stack trace is useful for debugging.

The message is often more appropriate
for displaying a user-friendly error.


9. ARRAY.FIND()
------------------------------------------

find() returns the first element that
satisfies a condition.

Example:

  const user = users.find(
    user => user.id === userId
  );

If a matching user exists, find() returns
that user object.

If no matching user exists, find() returns
undefined.

This is why getUser() checks:

  if (result === undefined)

find() returns a single element,
not an array.


10. ARRAY.FILTER()
------------------------------------------

filter() returns a new array containing
all elements that satisfy a condition.

Example:

  const result = orders.filter(
    order => order.userId === userId
  );

The callback is called for each existing
element in the array.

If the callback returns a truthy value,
the current element is included.

If the callback returns a falsy value,
the current element is excluded.

filter() does not directly modify
the original array.

If no elements match, filter() returns:

  []

Unlike find(), filter() always returns
an array when it completes normally.

Note:

The new array is a shallow copy of the
selected elements. Object elements are
still shared with the original array.


11. ARRAY.REDUCE()
------------------------------------------

reduce() combines array elements into
a single accumulated result.

Syntax:

  array.reduce((acc, cur) => {
    return updatedAccumulator;
  }, initialValue);

In this exercise:

  const total = userOrders.reduce(
    (acc, order) => {
      return acc + order.amount;
    },
    0
  );

acc is the accumulator.

order is the current array element.

0 is the initial accumulator value.

For Alice:

  Initial acc = 0

  First iteration:
    acc = 0
    order.amount = 100
    return 100

  Second iteration:
    acc = 100
    order.amount = 200
    return 300

  Final result = 300

The returned value becomes the accumulator
for the next iteration.

The initial value is especially important
when the array is empty.

  [].reduce((acc, cur) => acc + cur, 0)

returns 0.

Without an initial value, reducing an
empty array throws a TypeError.


12. PROMISE.ALL()
------------------------------------------

Promise.all() is a static method of
the Promise constructor.

It is not an instance method.

Syntax:

  Promise.all([p1, p2, p3]);

It returns a new Promise.

If all input Promises fulfill, the returned
Promise fulfills with an array containing
their fulfillment values.

If any input Promise rejects, the returned
Promise rejects with that rejection reason.

In this exercise:

  Promise.all([
    getUser(userId),
    getOrders(userId)
  ]);

getUser() and getOrders() are both called
before Promise.all() receives their Promises.

Their asynchronous operations can therefore
overlap.

Promise.all() coordinates these operations.

It does not itself start the operations.

It also does not create additional
JavaScript threads.


13. CONCURRENT VS SEQUENTIAL EXECUTION
------------------------------------------

getUser() takes approximately 1000 ms.

getOrders() takes approximately 500 ms.

Sequential execution:

  getUser(userId)
    .then(user => getOrders(userId));

Approximate total time:

  1000 + 500 = 1500 ms

Concurrent execution:

  Promise.all([
    getUser(userId),
    getOrders(userId)
  ]);

Approximate total time:

  max(1000, 500) = 1000 ms

Promise.all() is useful when operations
are independent and can overlap.

In this exercise, both functions already
have access to userId.

Therefore, getOrders() does not need to
wait for getUser() to finish.

However, if the second operation requires
the result of the first operation,
sequential execution may be necessary.


14. PROMISE.ALL() RESULT ORDER
------------------------------------------

Promise.all() preserves the input order,
not the completion order.

Example:

  Promise.all([
    getUser(1),
    getOrders(1)
  ]);

getOrders() finishes first because its
timer is shorter.

However, the result array is still:

  [user, orders]

The user result is at index 0.

The orders result is at index 1.

The completion order does not change
the positions of the results.


15. ARRAY DESTRUCTURING
------------------------------------------

Consider:

  .then(([user, userOrders]) => {
    // Use user and userOrders
  });

The callback receives ONE argument.

That argument is an array containing
the fulfillment values from Promise.all().

Array destructuring extracts the elements
into separate variables.

The following two versions are equivalent:

  .then(results => {
    const user = results[0];
    const userOrders = results[1];
  });

  .then(([user, userOrders]) => {
    // Use the extracted variables
  });

The square brackets indicate array
destructuring.

This is different from:

  .then((user, userOrders) => {});

The second version declares two separate
function parameters.

Promise.then() supplies only one
fulfillment value to its callback.


16. ERROR PROPAGATION WITH PROMISE.ALL()
------------------------------------------

Consider:

  getUserSummary(3);

getUser(3) rejects because the user
does not exist.

getOrders(3) fulfills with an empty array.

Even though getOrders(3) succeeds,
Promise.all() rejects because one of
its input Promises rejects.

The summary-building .then() callback
is skipped.

The rejection propagates to:

  .catch(error => console.log(error.message));

Output:

  User not found

Promise.all() does not automatically
cancel the other operations when one
of them rejects.

The remaining operations may continue
running independently.

This behavior is often called fail-fast.


17. RETURNING THE SUMMARY OBJECT
------------------------------------------

Inside getUserSummary():

  return {
    id: user.id,
    name: user.name,
    orderCount: userOrders.length,
    totalAmount: total
  };

This returns an ordinary JavaScript object
from the .then() callback.

The Promise returned by .then() becomes
fulfilled with this object.

Because getUserSummary() returns the
entire Promise chain, the caller can
access the summary using:

  getUserSummary(1)
    .then(summary => console.log(summary));

There are two important return statements:

  return Promise.all(...).then(...);

and:

  return { ... };

The outer return exposes the Promise
to the caller.

The inner return provides the fulfillment
value of that Promise.


18. VARIABLE SHADOWING
------------------------------------------

The original implementation used:

  .then(([user, orders]) => {});

This is valid JavaScript.

However, the local orders variable shadows
the outer orders array.

Inside the callback, orders refers to
the filtered orders for the current user.

Renaming it to userOrders makes the
distinction clearer:

  .then(([user, userOrders]) => {});

Variable shadowing is not necessarily
an error, but clear naming can improve
readability.


19. EVENT LOOP AND MICROTASKS
------------------------------------------

JavaScript executes synchronous code
using the call stack.

setTimeout() registers a timer with
the runtime.

When the timer becomes ready, its
callback can be executed by the event loop.

When resolve() or reject() settles
a Promise, the relevant Promise reaction
jobs are scheduled as microtasks.

Microtasks are processed after the
current JavaScript execution finishes,
at the runtime's microtask checkpoints.

For this exercise, the general sequence is:

  1. Execute synchronous code.
  2. Print A and B.
  3. Execute the 500 ms timer callbacks.
  4. Process their Promise reactions.
  5. Execute the 1000 ms timer callbacks.
  6. Process their Promise reactions.

The exact timing is controlled by the
runtime and the event loop.

Do not assume that asynchronous operations
always complete in the order in which
they were started.


20. EXPECTED OUTPUT
------------------------------------------

A
B

[
  { id: 101, userId: 1, amount: 100 },
  { id: 102, userId: 1, amount: 200 }
]

[ { id: 103, userId: 2, amount: 300 } ]

[]

Bob

Error: User not found
  ... stack trace ...

{ id: 1, name: 'Alice',
  orderCount: 2, totalAmount: 300 }

{ id: 2, name: 'Bob',
  orderCount: 1, totalAmount: 300 }

User not found


21. REAL-WORLD APPLICATIONS
------------------------------------------

This exercise simulates asynchronous
API requests using setTimeout().

In a real application, getUser() might
request user data from a backend API.

getOrders() might request order data
from another API.

For example:

  fetch("/api/users/1")

  fetch("/api/users/1/orders")

Both fetch() calls return Promises.

Promise.all() can coordinate independent
API requests.

The results can then be transformed
into a single object for rendering.

This pattern is commonly used in:

  - React applications
  - E-commerce dashboards
  - User profile pages
  - Backend API aggregation
  - Financial dashboards
  - Data analytics applications


22. KEY TAKEAWAYS
------------------------------------------

Promise represents the eventual outcome
of an operation.

resolve() provides a fulfillment value.

reject() provides a rejection reason.

.then() transforms or consumes the
fulfillment value.

.catch() handles rejection.

Both .then() and .catch() return
new Promises.

Promise.all() coordinates multiple
independent asynchronous operations.

find() retrieves one matching element.

filter() selects multiple elements.

reduce() aggregates elements.

Array destructuring extracts values
from an array.

Returning values and Promises correctly
is essential for Promise chaining.

Understanding these concepts provides
a foundation for async/await, fetch(),
React data fetching, and modern
JavaScript application development.

*/
