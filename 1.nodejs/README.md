# Node.js Promise and Async/Await Practice Exercises

A comprehensive set of exercises to master JavaScript Promises and async/await patterns.

## Overview

This practice set contains three levels of exercises:

1. **Promise Basics** - Fundamental promise concepts
2. **Async/Await** - Modern async patterns
3. **Advanced Exercises** - Real-world scenarios and patterns

## Getting Started

### Prerequisites
- Node.js installed (version 14 or higher recommended)
- Basic understanding of JavaScript

### Running the Exercises

Each file can be run independently with Node.js:

```bash
node 01-promise-basics.js
node 02-async-await.js
node 03-advanced-exercises.js
```

## Exercise Files

### 01-promise-basics.js
Covers fundamental Promise concepts:
- Creating promises
- Promise resolution and rejection
- Promise chaining
- `Promise.all()` for parallel operations
- `Promise.race()` for competitive operations
- Error handling with `.catch()`

**Topics:**
- Promise constructor
- `.then()` and `.catch()` methods
- Promise chaining
- Parallel promise execution
- Basic error handling

### 02-async-await.js
Modern async/await syntax and patterns:
- Converting promises to async/await
- Sequential async operations
- Parallel async operations with `Promise.all()`
- Error handling with try/catch
- Async iteration
- Combining multiple async operations

**Topics:**
- `async` function declaration
- `await` keyword usage
- Sequential vs parallel execution
- try/catch error handling
- for...of loops with await
- Async function composition

### 03-advanced-exercises.js
Real-world patterns and advanced techniques:
- Retry mechanisms
- Timeout wrappers
- Sequential processing with error recovery
- Concurrency limiting
- `Promise.allSettled()` usage
- Async queue implementation
- Debouncing async functions
- Race conditions with cleanup

**Topics:**
- Error recovery strategies
- Performance optimization
- Concurrency control
- Advanced promise combinators
- Custom async utilities
- Real-world patterns

## How to Practice

1. **Start with the Basics**: Open `01-promise-basics.js` and work through each exercise
2. **Read the TODO Comments**: Each exercise has clear instructions
3. **Uncomment Test Calls**: At the bottom of each file, uncomment the exercise functions to test
4. **Run and Iterate**: Run the file with Node.js and refine your solution
5. **Check Solutions**: If stuck, refer to `solutions.js` for example implementations

## Learning Path

### Beginner
Start with exercises 1-3 in `01-promise-basics.js`:
- Create and resolve promises
- Handle rejections
- Chain promise operations

### Intermediate
Complete `01-promise-basics.js` and move to `02-async-await.js`:
- Master async/await syntax
- Understand sequential vs parallel execution
- Handle errors with try/catch

### Advanced
Tackle `03-advanced-exercises.js`:
- Implement retry logic
- Control concurrency
- Build async utilities
- Handle complex error scenarios

## Tips for Success

1. **Start Simple**: Don't jump to advanced exercises too quickly
2. **Understand Promises First**: Async/await is syntactic sugar over promises
3. **Run Code Frequently**: Test your solutions often to get immediate feedback
4. **Read Error Messages**: They often point you to the solution
5. **Experiment**: Try different approaches to solve the same problem
6. **Time Yourself**: Challenge yourself to complete exercises faster

## Common Patterns Covered

### Error Handling
```javascript
// Promise style
promise.catch(error => console.log(error));

// Async/await style
try {
  await operation();
} catch (error) {
  console.log(error);
}
```

### Sequential Operations
```javascript
const result1 = await operation1();
const result2 = await operation2(result1);
const result3 = await operation3(result2);
```

### Parallel Operations
```javascript
const [result1, result2, result3] = await Promise.all([
  operation1(),
  operation2(),
  operation3()
]);
```

### Mixed Results
```javascript
const results = await Promise.allSettled([
  operation1(),
  operation2()
]);
```

## Additional Resources

- [MDN Promise Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [MDN Async/Await Guide](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Async_await)
- [JavaScript.info Promises](https://javascript.info/promise-basics)

## Solutions

Example solutions are provided in `solutions.js`. Try to complete the exercises on your own first!

To run solutions:
```bash
node solutions.js
```

Remember: There are multiple correct ways to solve each exercise. The solutions file shows one approach, but yours might be equally valid!

## Practice Schedule Suggestion

- **Day 1**: Complete 01-promise-basics.js exercises 1-3
- **Day 2**: Complete 01-promise-basics.js exercises 4-6
- **Day 3**: Complete 02-async-await.js exercises 1-4
- **Day 4**: Complete 02-async-await.js exercises 5-7
- **Day 5**: Start 03-advanced-exercises.js exercises 1-4
- **Day 6**: Complete 03-advanced-exercises.js exercises 5-8
- **Day 7**: Review and refactor your solutions

Happy coding!
