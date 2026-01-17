// Advanced Promise and Async/Await Exercises
// Run this file with: node 03-advanced-exercises.js

console.log('=== Advanced Exercises ===\n');

// Helper functions
function delay(ms, value) {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}

function randomDelay(maxMs, value) {
  const ms = Math.floor(Math.random() * maxMs);
  return delay(ms, value);
}

// Exercise 1: Retry mechanism
// TODO: Create a function that retries a failing operation up to 3 times
// If it fails all 3 times, throw the error
let attemptCount = 0;
function unreliableOperation() {
  attemptCount++;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (attemptCount < 3) {
        reject(new Error(`Attempt ${attemptCount} failed`));
      } else {
        resolve('Success on attempt 3!');
      }
    }, 100);
  });
}

async function retryOperation(operation, maxRetries = 3) {
  // Your code here
}

async function exercise1() {
  console.log('Exercise 1: Retry mechanism');
  attemptCount = 0;
  // Your code here - call retryOperation with unreliableOperation
}

// Exercise 2: Timeout wrapper
// TODO: Create a function that wraps a promise with a timeout
// If the promise doesn't resolve within the timeout, reject with a timeout error
function withTimeout(promise, timeoutMs) {
  // Your code here
}

async function exercise2() {
  console.log('\nExercise 2: Timeout wrapper');
  const slowOperation = delay(2000, 'Done');

  // Test with 1 second timeout (should fail)
  // Your code here
}

// Exercise 3: Sequential processing with error handling
// TODO: Process an array of items sequentially
// If one fails, log the error but continue with the rest
async function processItem(item) {
  await delay(200);
  if (item === 3) {
    throw new Error(`Item ${item} failed`);
  }
  return item * 2;
}

async function exercise3() {
  console.log('\nExercise 3: Sequential processing with error handling');
  const items = [1, 2, 3, 4, 5];

  // Your code here - process items, handle errors, continue processing
}

// Exercise 4: Parallel processing with concurrency limit
// TODO: Process items in parallel but limit to N concurrent operations
async function processWithDelay(item) {
  const result = await randomDelay(1000, item * 2);
  console.log(`Processed ${item} -> ${result}`);
  return result;
}

async function processWithLimit(items, limit) {
  // Your code here - process items with max 'limit' concurrent operations
  // Hint: Use a queue or batch processing approach
}

async function exercise4() {
  console.log('\nExercise 4: Parallel processing with concurrency limit');
  const items = [1, 2, 3, 4, 5, 6, 7, 8];

  // Process with max 3 concurrent operations
  // Your code here
}

// Exercise 5: Promise.allSettled usage
// TODO: Use Promise.allSettled to handle mixed success/failure results
function mixedOperations() {
  return [
    delay(100, 'Success 1'),
    Promise.reject(new Error('Failed 1')),
    delay(200, 'Success 2'),
    Promise.reject(new Error('Failed 2')),
    delay(150, 'Success 3')
  ];
}

async function exercise5() {
  console.log('\nExercise 5: Promise.allSettled usage');
  // Your code here - use Promise.allSettled and process results
}

// Exercise 6: Async queue
// TODO: Implement a simple async queue that processes tasks one at a time
class AsyncQueue {
  constructor() {
    this.queue = [];
    this.processing = false;
  }

  async add(asyncFn) {
    // Your code here
  }

  async processQueue() {
    // Your code here
  }
}

async function exercise6() {
  console.log('\nExercise 6: Async queue');
  const queue = new AsyncQueue();

  // Add tasks to queue
  queue.add(() => delay(300, 'Task 1'));
  queue.add(() => delay(100, 'Task 2'));
  queue.add(() => delay(200, 'Task 3'));

  // Your code here - process and log results
}

// Exercise 7: Debounced async function
// TODO: Create a debounced version of an async function
// The function should only execute after calls have stopped for a specified time
function debounceAsync(asyncFn, delayMs) {
  // Your code here
}

async function searchAPI(query) {
  await delay(100);
  return `Results for: ${query}`;
}

async function exercise7() {
  console.log('\nExercise 7: Debounced async function');
  const debouncedSearch = debounceAsync(searchAPI, 300);

  // Simulate rapid calls
  // Your code here
}

// Exercise 8: Race with cleanup
// TODO: Race multiple operations but cancel/cleanup the losers
async function raceWithCleanup(operations) {
  // Your code here
  // Bonus: Implement cancellation for losing operations
}

async function exercise8() {
  console.log('\nExercise 8: Race with cleanup');
  const operations = [
    delay(100, 'Fast'),
    delay(300, 'Medium'),
    delay(500, 'Slow')
  ];

  // Your code here
}

// Uncomment to test your solutions:
// exercise1();
// exercise2();
// exercise3();
// exercise4();
// exercise5();
// exercise6();
// exercise7();
// exercise8();
