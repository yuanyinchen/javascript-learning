
---
title: JavaScript Closures
description: Understand JavaScript closures through runnable examples.
---

## What Is a Closure?

A closure is a function that retains access to its
lexical environment, even after the outer function returns.

## Example 1: A Simple Counter

```javascript
function createCounter(initialValue = 0) {
  let count = initialValue;

  return {
    increment() {
      return ++count;
    },

    decrement() {
      return --count;
    },

    getValue() {
      return count;
    }
  };
}

const counter = createCounter(10);

console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.getValue());  // 12
```

## How Does It Work?

The `count` variable belongs to the lexical environment
created when `createCounter()` is called.

All three returned methods share access to that variable.

## Key Concepts

- Closures retain access to variable bindings.
- Each call to `createCounter()` creates independent state.
- Multiple functions can share the same lexical environment.
- Assigning a counter object to another variable does not create a new counter.

## Try It Yourself

1. Create two independent counters.
2. Increment the first counter twice.
3. Verify that the second counter remains unchanged.
4. Assign the first counter to another variable.
5. Verify that both variables reference the same counter.

