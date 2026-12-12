const users = [
	{ name: "Alice", age: 25, active: true },
	{ name: "Bob", age: 16, active: true },
	{ name: "Charlie", age: 32, active: false },
	{ name: "David", age: 21, active: true }
  ];
  
  // ========================================
  // Method 1: for...of
  // ========================================
  
  // Notes:
  // 1. for...of iterates over array values.
  // 2. for...in iterates over enumerable property keys.
  // 3. Use user.name or user["name"] to access properties.
  // 4. const prevents reassignment, not object mutation.
  // 5. push() modifies the existing array.
  
  const result1 = [];
  
  for (const user of users) {
	if (user.age >= 18 && user.active) {
	  result1.push(user.name);
	}
  }
  
  console.log("Test for...of:", result1);
  
  
  // ========================================
  // Method 2: filter() + map()
  // ========================================
  
  // Notes:
  // 1. filter() selects elements based on a condition.
  // 2. map() transforms each element into a new value.
  // 3. Both methods return new arrays.
  // 4. Method chaining avoids intermediate variables.
  // 5. Arrow functions with expression bodies
  //    return values implicitly.
  
  const result2 = users
	.filter(user => user.age >= 18 && user.active)
	.map(user => user.name);
  
  console.log("Test filter and map:", result2);
  
  
  // ========================================
  // Method 3: reduce()
  // ========================================
  
  // Notes:
  // 1. reduce() accepts a callback and an initial value.
  // 2. acc represents the accumulator.
  // 3. user represents the current array element.
  // 4. The initial value is passed as the first acc.
  // 5. Each callback's return value becomes the next acc.
  // 6. Always return acc in this implementation,
  //    even when the condition is false.
  // 7. Filtering and transformation occur in one pass.
  
  const result3 = users.reduce((acc, user) => {
	if (user.age >= 18 && user.active) {
	  acc.push(user.name);
	}
  
	return acc;
  }, []);
  
  console.log("Test reduce:", result3);


  // ========================================
// Complexity Comparison
// ========================================
//
// Method          Time       Extra Space
// for...of        O(n)       O(1)
// filter + map    O(n)       O(n)
// reduce          O(n)       O(1)
//
// Extra space excludes the final output array.
//
// for...of: straightforward and flexible.
// filter + map: declarative and readable.
// reduce: flexible aggregation in a single pass.