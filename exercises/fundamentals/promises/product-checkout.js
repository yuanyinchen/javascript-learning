/**
 * Product Checkout
 *
 * Topic: JavaScript Promises and Async/Await
 *
 * Objectives:
 * - Create asynchronous functions using Promise.
 * - Consume Promises using async/await.
 * - Execute independent asynchronous operations concurrently.
 * - Handle errors using throw and try/catch.
 * - Combine asynchronous operations with business logic.
 * - Test multiple asynchronous operations sequentially.
 */

// ============================================================
// 1. Mock Data
// ============================================================

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Keyboard", price: 100 },
];

const inventory = [
  { productId: 1, stock: 5 },
  { productId: 2, stock: 0 },
  { productId: 3, stock: 10 },
];

const testCases = [
  [1, 2],
  [3, 2],
  [3, 5],
  [2, 1],
  [99, 1],
  [1, 6],
  [1, 0],
];

// ============================================================
// 2. Get Product Information
// ============================================================

function getProduct(productId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = products.find(
        (product) => product.id === productId,
      );

      if (result === undefined) {
        reject(new Error("Product not found"));
      } else {
        resolve(result);
      }
    }, 1000);
  });
}

// ============================================================
// 3. Get Inventory
// ============================================================

function getInventory(productId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = inventory.find(
        (product) => product.productId === productId,
      );

      if (result === undefined) {
        reject(new Error("Inventory not found"));
      } else {
        resolve(result.stock);
      }
    }, 500);
  });
}

// ============================================================
// 4. Calculate Shipping
// ============================================================

async function calculateShipping(totalAmount) {
  if (totalAmount < 0) {
    throw new Error("Invalid amount");
  }

  if (totalAmount >= 500 || totalAmount === 0) {
    return 0;
  }

  return 20;
}

// ============================================================
// 5. Checkout
// ============================================================

async function checkout(productId, quantity) {
  // Validate quantity before starting asynchronous operations.
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Invalid quantity");
  }

  // Fetch product information and inventory concurrently.
  const [product, stock] = await Promise.all([
    getProduct(productId),
    getInventory(productId),
  ]);

  // Validate available inventory.
  if (stock < quantity) {
    throw new Error("Insufficient stock");
  }

  // Calculate order amounts.
  const subtotal = product.price * quantity;
  const shipping = await calculateShipping(subtotal);
  const total = subtotal + shipping;

  // Return the checkout summary.
  return {
    productId: product.id,
    name: product.name,
    quantity,
    unitPrice: product.price,
    subtotal,
    shipping,
    total,
  };
}

// ============================================================
// 6. Test Runner
// ============================================================

async function main() {
  for (const [productId, quantity] of testCases) {
    console.log(
      `\nTesting product ${productId}, quantity ${quantity}`,
    );

    try {
      const result = await checkout(productId, quantity);
      console.log(result);
    } catch (error) {
      console.log(error.message);
    }
  }
}

// ============================================================
// 7. Program Entry Point
// ============================================================

main();

// ============================================================
// Learning Notes
// ============================================================

/*

1. PROMISE PRODUCERS AND CONSUMERS
------------------------------------------------------------

A Promise producer creates and returns a Promise.

Examples in this exercise:

  getProduct(productId)
  getInventory(productId)
  calculateShipping(totalAmount)
  checkout(productId, quantity)

A Promise consumer obtains the eventual result of a Promise.

There are two common ways to consume a Promise:

  promise.then(...)
  await promise

Async/await does not replace Promises.

It provides a more readable way to work with them.


2. CREATING PROMISES MANUALLY
------------------------------------------------------------

The Promise constructor accepts an executor function:

  new Promise((resolve, reject) => {
    // asynchronous operation
  });

The executor function runs synchronously when the Promise
is created.

The resolve and reject parameters are functions provided
by the JavaScript Promise implementation.

  resolve(value)

Fulfills the Promise when value is an ordinary value.

  reject(error)

Rejects the Promise with the supplied reason.

If resolve receives another Promise, the original Promise
adopts the eventual outcome of that Promise.

A Promise can settle only once.


3. SIMULATING ASYNCHRONOUS OPERATIONS
------------------------------------------------------------

setTimeout is used to simulate operations that take time.

In this exercise:

  getProduct()   -> 1000 milliseconds
  getInventory() ->  500 milliseconds

In real applications, these operations might involve:

  - HTTP requests
  - Database queries
  - External APIs
  - Inventory management services

setTimeout itself does not return a Promise.

We wrap it inside a Promise to make the simulated operation
compatible with async/await.


4. ARRAY.FIND()
------------------------------------------------------------

Array.find() returns the first element that satisfies
the callback condition.

Example:

  const product = products.find(
    (product) => product.id === productId
  );

If a matching element exists, find() returns that element.

If no matching element exists, find() returns undefined.

Unlike filter(), find() does not return an array.

  find()   -> one element or undefined
  filter() -> an array of matching elements

This is useful when searching for a record by a unique ID.


5. FUNCTION RETURN VALUES AND DATA STRUCTURES
------------------------------------------------------------

getProduct() fulfills its Promise with a product object:

  {
    id: 1,
    name: "Laptop",
    price: 1000
  }

getInventory() fulfills its Promise with a number:

  5

This is because getInventory() calls:

  resolve(result.stock);

It does not call:

  resolve(result);

Therefore, after awaiting getInventory(), the result
is a number rather than an inventory object.

Correct:

  if (stock < quantity)

Incorrect:

  if (stock.amount < quantity)

Always understand the return type and data structure
of a function before consuming its result.


6. ZERO IS A VALID VALUE
------------------------------------------------------------

A product may have zero units in stock.

For example:

  { productId: 2, stock: 0 }

Zero stock does not mean that the inventory record
does not exist.

The inventory record exists, but the product is
currently out of stock.

Therefore, we check:

  result === undefined

instead of checking whether result.stock is truthy.

A missing record and a valid record containing zero
are different business conditions.


7. ASYNC FUNCTIONS ALWAYS RETURN PROMISES
------------------------------------------------------------

An async function always returns a Promise, even if
its body does not contain an await expression.

Example:

  async function getNumber() {
    return 100;
  }

Calling:

  getNumber()

returns a Promise fulfilled with 100.

Calling:

  await getNumber()

produces the fulfillment value 100.

An async function does not directly return an ordinary
number, string, or object to its caller.

If an async function has no explicit return statement,
its Promise fulfills with undefined.


8. RETURN AND THROW IN ASYNC FUNCTIONS
------------------------------------------------------------

Inside an async function:

  return value;

fulfills the returned Promise with an ordinary value.

  throw new Error("Something went wrong");

rejects the returned Promise if the exception is not
caught inside the function.

For example:

  async function calculateShipping(totalAmount) {
    if (totalAmount < 0) {
      throw new Error("Invalid amount");
    }

    return 20;
  }

There is no need to manually create a Promise here.

There is also no need to explicitly call resolve()
or reject().

The async function handles these mechanisms automatically.


9. AWAIT AND PROMISE FULFILLMENT VALUES
------------------------------------------------------------

The await operator waits for the outcome of a Promise.

If the Promise fulfills, await produces its fulfillment
value.

If the Promise rejects, await throws its rejection reason.

Example:

  const shipping = await calculateShipping(subtotal);

The variable shipping contains a number, not a Promise.

Without await:

  const shipping = calculateShipping(subtotal);

The variable shipping contains a Promise object.

This distinction is important when performing calculations.

  subtotal + shipping

requires shipping to be a number.


10. AWAIT DOES NOT BLOCK THE JAVASCRIPT THREAD
------------------------------------------------------------

When an async function reaches an await expression,
its execution is suspended.

The JavaScript thread is free to execute other code.

When the awaited Promise settles, the continuation
of the async function is scheduled as a microtask.

The async function then resumes execution.

Even awaiting an already fulfilled Promise or an
ordinary value introduces an asynchronous continuation.

Await suspends the current async function, not the
entire JavaScript runtime.


11. ASYNC/AWAIT AND PROMISE.THEN()
------------------------------------------------------------

Async/await provides a more readable way to express
many Promise-based operations.

Promise-based style:

  checkout(1, 2)
    .then((result) => console.log(result))
    .catch((error) => console.log(error.message));

Async/await style:

  async function main() {
    try {
      const result = await checkout(1, 2);
      console.log(result);
    } catch (error) {
      console.log(error.message);
    }
  }

Both approaches consume the result of a Promise.

Async/await is especially useful when multiple asynchronous
operations depend on the results of earlier operations.

It allows asynchronous code to be written in a style
that resembles ordinary synchronous code.


12. SEQUENTIAL ASYNCHRONOUS OPERATIONS
------------------------------------------------------------

Consider the following code:

  const product = await getProduct(productId);
  const stock = await getInventory(productId);

getInventory() is not called until getProduct()
has completed successfully.

Approximate execution time:

  1000ms + 500ms = 1500ms

Sequential execution is appropriate when one operation
depends on the result of another operation.

However, unnecessary sequential execution can reduce
application performance.


13. CONCURRENT OPERATIONS WITH PROMISE.ALL()
------------------------------------------------------------

Promise.all() accepts an iterable of values and Promises
and returns a new Promise.

Example:

  const [product, stock] = await Promise.all([
    getProduct(productId),
    getInventory(productId),
  ]);

Both functions are called while constructing the array.

Their asynchronous operations can therefore overlap.

Approximate execution time:

  max(1000ms, 500ms) = 1000ms

Promise.all() does not itself start these operations.

Calling getProduct() and getInventory() starts them.

Promise.all() coordinates their results.

This is useful when multiple asynchronous operations
are independent of each other.


14. PROMISE.ALL() PRESERVES INPUT ORDER
------------------------------------------------------------

Promise.all() preserves the order of its input values,
regardless of the order in which the Promises fulfill.

In this exercise:

  getProduct()   -> finishes after approximately 1000ms
  getInventory() -> finishes after approximately 500ms

Although getInventory() finishes first, the result is:

  [product, stock]

not:

  [stock, product]

The result order follows the input array order,
not the completion order.


15. ARRAY DESTRUCTURING
------------------------------------------------------------

Promise.all() fulfills with an array of results.

Instead of writing:

  const results = await Promise.all([
    getProduct(productId),
    getInventory(productId),
  ]);

  const product = results[0];
  const stock = results[1];

We can use array destructuring:

  const [product, stock] = await Promise.all([
    getProduct(productId),
    getInventory(productId),
  ]);

Array destructuring assigns values according to
their positions in the array.

It makes the code shorter and more readable.


16. PROMISE.ALL() ERROR PROPAGATION
------------------------------------------------------------

Promise.all() fulfills only when all input Promises
fulfill successfully.

If any input Promise rejects, the Promise returned
by Promise.all() rejects with the first rejection
reason it observes.

This behavior is commonly called fail-fast.

Example:

  checkout(99, 1)

Both getProduct(99) and getInventory(99) will reject.

getInventory() normally rejects first because its
simulated delay is shorter.

Therefore, the expected error is:

  Inventory not found

Important:

Promise.all() does not automatically cancel the
remaining asynchronous operations.

The product lookup can still finish and reject later.


17. ASYNCHRONOUS ERROR PROPAGATION
------------------------------------------------------------

Consider the following statement:

  const [product, stock] = await Promise.all([
    getProduct(productId),
    getInventory(productId),
  ]);

If Promise.all() rejects, await throws the rejection
reason inside checkout().

Because checkout() does not catch that exception,
its own returned Promise becomes rejected.

The caller can then handle the error:

  try {
    const result = await checkout(99, 1);
  } catch (error) {
    console.log(error.message);
  }

Errors can propagate through multiple asynchronous
function calls.

Not every async function needs its own try/catch block.

Handle errors at the appropriate level of the application.


18. GUARD CLAUSES
------------------------------------------------------------

A guard clause checks for invalid or exceptional
conditions before executing the main business logic.

Example:

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Invalid quantity");
  }

This prevents invalid input from reaching the
remaining checkout operations.

It also avoids unnecessary product and inventory
lookups.

Guard clauses reduce nested conditional statements
and improve readability.


19. INPUT VALIDATION
------------------------------------------------------------

Number.isInteger() determines whether a value is
an integer.

Examples:

  Number.isInteger(2)     -> true
  Number.isInteger(0)     -> true
  Number.isInteger(-2)    -> true
  Number.isInteger(2.5)   -> false
  Number.isInteger("2")   -> false

However, an integer is not necessarily positive.

Therefore, quantity validation requires two conditions:

  !Number.isInteger(quantity) || quantity <= 0

The quantity must be both:

  - An integer
  - Greater than zero

This prevents invalid quantities such as negative
numbers, zero, decimals, and numeric strings.


20. EARLY RETURN AND REDUCING NESTING
------------------------------------------------------------

Consider calculateShipping():

  if (totalAmount < 0) {
    throw new Error("Invalid amount");
  }

  if (totalAmount >= 500 || totalAmount === 0) {
    return 0;
  }

  return 20;

There is no need to use else after a return or throw
that exits the current function.

Early returns make the control flow easier to follow.

The reader can understand the function from top
to bottom without tracking multiple nested branches.

This is particularly useful in functions that
contain several validation conditions.


21. BUSINESS LOGIC AND EDGE CASES
------------------------------------------------------------

Shipping rules in this exercise:

  totalAmount < 0    -> throw an error
  totalAmount === 0  -> free shipping
  totalAmount >= 500 -> free shipping
  otherwise          -> shipping costs 20

Zero is treated as a special case.

This is an intentional business rule introduced
during the exercise.

A zero-value order does not incur a shipping fee
under these simplified rules.

Boundary conditions are important when designing
business logic.

Examples:

  - Zero
  - Negative numbers
  - Exact threshold values
  - Missing records
  - Insufficient inventory


22. DEPENDENT AND INDEPENDENT OPERATIONS
------------------------------------------------------------

Product information and inventory information are
independent operations.

They can be requested concurrently:

  await Promise.all([
    getProduct(productId),
    getInventory(productId),
  ]);

However, calculating shipping depends on knowing
the subtotal.

Therefore:

  const subtotal = product.price * quantity;
  const shipping = await calculateShipping(subtotal);
  const total = subtotal + shipping;

These operations must follow their dependency order.

A good asynchronous design identifies which operations
can run concurrently and which must run sequentially.


23. SUBTOTAL, SHIPPING, AND TOTAL
------------------------------------------------------------

subtotal represents the total price of the products
before shipping.

  subtotal = unitPrice * quantity

shipping represents the shipping fee.

total represents the final amount payable.

  total = subtotal + shipping

Example:

  Product: Keyboard
  Unit price: 100
  Quantity: 2

  subtotal = 100 * 2 = 200
  shipping = 20
  total = 200 + 20 = 220

A real e-commerce system may also include taxes,
discounts, coupons, and other fees.

Those features are intentionally excluded from
this exercise.


24. OBJECT PROPERTY SHORTHAND
------------------------------------------------------------

When an object property name is the same as the
variable name, JavaScript allows shorthand syntax.

Instead of:

  return {
    quantity: quantity,
    subtotal: subtotal,
    shipping: shipping,
    total: total
  };

We can write:

  return {
    quantity,
    subtotal,
    shipping,
    total
  };

Both forms produce the same object structure.

This syntax is commonly used in modern JavaScript,
TypeScript, and React applications.


25. ASYNC FUNCTION COMPOSITION
------------------------------------------------------------

An async function can call another async function.

In this exercise:

  main()
    -> checkout()
       -> getProduct()
       -> getInventory()
       -> calculateShipping()

checkout() consumes multiple asynchronous results
and produces a new Promise.

main() consumes the Promise returned by checkout().

This creates an asynchronous function call chain.

Each function has a separate responsibility,
making the program easier to maintain and test.


26. THE MAIN FUNCTION
------------------------------------------------------------

main() is an ordinary function name.

It is not a reserved JavaScript keyword.

Unlike C or Java program entry points, JavaScript
does not automatically invoke a function named main.

Defining:

  async function main() {
    // program logic
  }

does not execute the function.

We must explicitly call:

  main();

The main function serves as the entry point and
test runner for this exercise.


27. FOR...OF AND ARRAY DESTRUCTURING
------------------------------------------------------------

The test cases are stored in a two-dimensional array:

  const testCases = [
    [1, 2],
    [3, 2],
    [3, 5]
  ];

Each inner array contains:

  [productId, quantity]

We can combine for...of with array destructuring:

  for (const [productId, quantity] of testCases) {
    // test logic
  }

During each iteration, the two values are assigned
to their corresponding variables.

This avoids manually accessing array indexes and
reduces repetitive test code.


28. TRY/CATCH INSIDE A LOOP
------------------------------------------------------------

The try/catch block is placed inside the for loop:

  for (const [productId, quantity] of testCases) {
    try {
      const result = await checkout(productId, quantity);
      console.log(result);
    } catch (error) {
      console.log(error.message);
    }
  }

If one checkout operation fails, its error is caught
during the current iteration.

The loop then continues with the next test case.

If try/catch were placed outside the loop, the first
unhandled exception inside the loop would terminate
the remaining iterations.

This is an example of error isolation.


29. SEQUENTIAL OUTER LOOP, CONCURRENT INNER OPERATIONS
------------------------------------------------------------

The main function executes checkout test cases
sequentially because await is inside the for loop.

Each checkout must finish or fail before the next
test begins.

However, inside each checkout, product and inventory
lookups are executed concurrently using Promise.all().

Therefore, this program combines two execution models:

  Outer level:
    Sequential execution of checkout tests.

  Inner level:
    Concurrent execution of independent lookups.

Sequential and concurrent execution can coexist
within the same asynchronous program.


30. EXPECTED TEST RESULTS
------------------------------------------------------------

checkout(1, 2)

  Product: Laptop
  Quantity: 2
  Subtotal: 2000
  Shipping: 0
  Total: 2000

checkout(3, 2)

  Product: Keyboard
  Quantity: 2
  Subtotal: 200
  Shipping: 20
  Total: 220

checkout(3, 5)

  Product: Keyboard
  Quantity: 5
  Subtotal: 500
  Shipping: 0
  Total: 500

checkout(2, 1)

  Error: Insufficient stock

checkout(99, 1)

  Expected error: Inventory not found

checkout(1, 6)

  Error: Insufficient stock

checkout(1, 0)

  Error: Invalid quantity


31. CODE FORMATTING WITH PRETTIER
------------------------------------------------------------

Prettier is a code formatting tool.

It automatically formats:

  - Indentation
  - Whitespace
  - Line breaks
  - Semicolons
  - Arrow function parameters
  - Trailing commas

Prettier improves code readability and consistency.

However, it does not fix business logic errors.

It also does not replace the need to understand
JavaScript syntax and asynchronous programming.

Recommended workflow:

  1. Write code manually.
  2. Run and test the code.
  3. Format the code with Prettier.
  4. Review the changes.
  5. Commit and push to GitHub.


32. REAL-WORLD APPLICATIONS AND LIMITATIONS
------------------------------------------------------------

This exercise simulates a simplified e-commerce
checkout service.

In a real application:

  getProduct()
    -> Product database or product API

  getInventory()
    -> Inventory management service

  calculateShipping()
    -> Shipping calculation service

  checkout()
    -> Order processing service

  main()
    -> Test runner, API handler, or UI event handler

The current exercise does not modify inventory,
process payments, or create persistent orders.

A production checkout system must also handle
inventory reservations, concurrent purchases,
payment failures, transaction consistency, and
more comprehensive input validation.

This exercise focuses on asynchronous JavaScript,
not production-ready e-commerce architecture.


33. KEY TAKEAWAYS
------------------------------------------------------------

- A Promise represents the eventual outcome of an operation.
- Async functions always return Promises.
- Await obtains a Promise's fulfillment value.
- Await throws when the awaited Promise rejects.
- Await suspends a function, not the JavaScript thread.
- Return fulfills an async function's Promise with a plain value.
- An uncaught throw rejects an async function's Promise.
- Promise.all() coordinates independent asynchronous operations.
- Promise.all() preserves input order.
- Promise.all() does not automatically cancel other operations.
- Guard clauses reduce unnecessary nesting.
- Function return types and data structures matter.
- Error handling can be delegated to the caller.
- Try/catch inside a loop isolates individual failures.
- Sequential and concurrent operations can be combined.
- Code formatting and business logic are separate concerns.

*/
