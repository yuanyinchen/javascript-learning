
/*
 * JavaScript Closure Practice: createCounter()
 *
 * Concepts:
 * - Lexical Scope
 * - Closure
 * - Private State / Encapsulation
 * - Independent Lexical Environments
 * - Object References
 */

// TEST ONE
// Verify basic counter functionality:
// 1. The default initial value is 0.
// 2. increment() increases the private count by 1.
// 3. decrement() decreases the private count by 1.
// 4. getValue() returns the current count without modifying it.
//
// Expected results: 1, 2, 1, 1

// TEST TWO
// Verify independent closure states:
// 1. Each call to createCounter() creates a new lexical environment.
// 2. counter1 starts at 10, while counter2 starts at 20.
// 3. Changes to counter1 do not affect counter2.
// 4. Each counter maintains its own private count.
//
// Expected final values: counter1 = 12, counter2 = 21

// TEST THREE
// Verify object references and shared closure state:
// 1. Assigning counter1 to counter3 does NOT create a new object.
// 2. Both variables reference the same counter object.
// 3. Calling counter3.increment() also changes the value
//    observed through counter1.
// 4. No new closure is created by the assignment.
//
// Expected final values: counter1 = 13, counter3 = 13

function createCounter(initialValue = 0 ){

    let count = initialValue ;
    return {
        increment(){
            return ++count;
        },
        decrement(){
            return --count;
        },
        getValue(){
            return count;
        }
    }
}

const counter = createCounter();
// TEST ONE 
console.log(" == TEST ONE == ");
console.log("increase first time", counter.increment());
console.log("increase second time", counter.increment());
console.log("decrease first time", counter.decrement());
console.log("get value", counter.getValue());
// TEST TWO 
console.log("\n == TEST TWO == ");
const counter1 = createCounter(10);
const counter2 = createCounter(20);


console.log("count1 increase first time" ,counter1.increment());
console.log("count1 increase second time", counter1.increment());
console.log("count2 increase first time", counter2.increment());
console.log("count1 value: " , counter1.getValue());
console.log("count 2 value: " , counter2.getValue());

console.log("\n== TEST THREE ==");

const counter3 = counter1;

console.log("counter3 increment:", counter3.increment());
console.log("counter1 value:", counter1.getValue());
console.log("counter3 value:", counter3.getValue());
console.log("Same object:", counter1 === counter3);
