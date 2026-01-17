// Solutions for Promise and Async/Await Exercises
// This file contains example solutions for all exercises
// Try to solve them yourself first before looking at these!

console.log('=== Solutions ===\n');

function delay(ms, value) {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}

// ============= PROMISE BASICS SOLUTIONS =============

// Exercise 1: Create a simple promise
function solution1() {
  console.log('Solution 1:');
  const promise = new Promise((resolve) => {
    setTimeout(() => {
      resolve('Success!');
    }, 1000);
  });

  promise.then(result => console.log(result));
}

// Exercise 2: Promise that rejects
function solution2() {
  console.log('\nSolution 2:');
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error('Failed!'));
    }, 500);
  });

  promise.catch(error => console.log('Caught error:', error.message));
}

// Exercise 3: Chaining promises
function solution3() {
  console.log('\nSolution 3:');
  Promise.resolve(5)
    .then(num => num * 2)
    .then(num => num + 10)
    .then(result => console.log('Final result:', result));
}

// Exercise 4: Promise.all
function solution4() {
  console.log('\nSolution 4:');
  const promises = [
    delay(100, 'First'),
    delay(200, 'Second'),
    delay(300, 'Third')
  ];

  Promise.all(promises)
    .then(results => console.log('All results:', results));
}

// Exercise 5: Promise.race
function solution5() {
  console.log('\nSolution 5:');
  const promises = [
    delay(300, 'Slow'),
    delay(100, 'Fast'),
    delay(200, 'Medium')
  ];

  Promise.race(promises)
    .then(result => console.log('First result:', result));
}

// Exercise 6: Error handling
function solution6() {
  console.log('\nSolution 6:');
  const promise = new Promise((resolve, reject) => {
    const random = Math.random();
    setTimeout(() => {
      if (random > 0.5) {
        resolve('Success!');
      } else {
        reject(new Error('Random failure'));
      }
    }, 500);
  });

  promise
    .then(result => console.log('Success:', result))
    .catch(error => console.log('Error:', error.message));
}

// ============= ASYNC/AWAIT SOLUTIONS =============

// Exercise 1: Basic async/await
async function asyncSolution1() {
  console.log('\nAsync Solution 1:');
  const result = await delay(1000, 'Hello');
  console.log(result);
  return result;
}

// Exercise 2: Sequential async operations
async function asyncSolution2() {
  console.log('\nAsync Solution 2:');
  let value = await delay(500, 10);
  value = await delay(300, value + 5);
  value = await delay(200, value * 2);
  console.log('Final result:', value);
  return value;
}

// Exercise 3: Parallel async operations
async function asyncSolution3() {
  console.log('\nAsync Solution 3:');
  const results = await Promise.all([
    delay(100, 5),
    delay(200, 10),
    delay(150, 15)
  ]);

  const sum = results.reduce((acc, val) => acc + val, 0);
  console.log('Sum:', sum);
  return sum;
}

// Exercise 4: Error handling
function mayFail() {
  return new Promise((resolve, reject) => {
    const random = Math.random();
    setTimeout(() => {
      if (random > 0.5) {
        resolve('Success!');
      } else {
        reject(new Error('Failed!'));
      }
    }, 500);
  });
}

async function asyncSolution4() {
  console.log('\nAsync Solution 4:');
  try {
    const result = await mayFail();
    console.log('Operation succeeded:', result);
  } catch (error) {
    console.log('Operation failed:', error.message);
  }
}

// Exercise 5: Async iteration
async function asyncSolution5() {
  console.log('\nAsync Solution 5:');
  const numbers = [1, 2, 3, 4];

  for (const num of numbers) {
    await delay(num * 100);
    console.log('Processed:', num);
  }
}

// Exercise 6: Async function returning values
async function fetchUser(userId) {
  await delay(1000);
  return {
    id: userId,
    name: 'John Doe',
    email: 'john@example.com'
  };
}

async function asyncSolution6() {
  console.log('\nAsync Solution 6:');
  const user = await fetchUser(123);
  console.log('User:', user);
}

// Exercise 7: Combining operations
async function asyncSolution7() {
  console.log('\nAsync Solution 7:');
  const user = await delay(500, { id: 1, name: 'John' });
  const posts = await delay(500, [
    { id: 1, userId: user.id, title: 'Post 1' },
    { id: 2, userId: user.id, title: 'Post 2' }
  ]);
  const comments = await delay(500, [
    { postId: posts[0].id, text: 'Great post!' }
  ]);

  const combined = { user, posts, comments };
  console.log('Combined data:', combined);
  return combined;
}

// ============= ADVANCED SOLUTIONS =============

// Exercise 1: Retry mechanism
async function retryOperation(operation, maxRetries = 3) {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await operation();
    } catch (error) {
      console.log(`Attempt ${i + 1} failed:`, error.message);
      lastError = error;
    }
  }

  throw lastError;
}

// Exercise 2: Timeout wrapper
function withTimeout(promise, timeoutMs) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Operation timed out')), timeoutMs)
    )
  ]);
}

// Exercise 3: Sequential processing with error handling
async function processItemSafe(item) {
  await delay(200);
  if (item === 3) {
    throw new Error(`Item ${item} failed`);
  }
  return item * 2;
}

async function advancedSolution3() {
  console.log('\nAdvanced Solution 3:');
  const items = [1, 2, 3, 4, 5];
  const results = [];

  for (const item of items) {
    try {
      const result = await processItemSafe(item);
      console.log(`Item ${item} processed:`, result);
      results.push(result);
    } catch (error) {
      console.log(`Error processing item ${item}:`, error.message);
      results.push(null);
    }
  }

  console.log('All results:', results);
}

// Exercise 4: Parallel processing with limit
async function processWithLimit(items, limit, processFn) {
  const results = [];
  const executing = [];

  for (const item of items) {
    const promise = processFn(item).then(result => {
      executing.splice(executing.indexOf(promise), 1);
      return result;
    });

    results.push(promise);
    executing.push(promise);

    if (executing.length >= limit) {
      await Promise.race(executing);
    }
  }

  return Promise.all(results);
}

// Exercise 5: Promise.allSettled
async function advancedSolution5() {
  console.log('\nAdvanced Solution 5:');
  const operations = [
    delay(100, 'Success 1'),
    Promise.reject(new Error('Failed 1')),
    delay(200, 'Success 2')
  ];

  const results = await Promise.allSettled(operations);

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      console.log(`Operation ${index + 1} succeeded:`, result.value);
    } else {
      console.log(`Operation ${index + 1} failed:`, result.reason.message);
    }
  });
}

// Run a few solutions as examples
// Uncomment to run:
// solution1();
// solution3();
// asyncSolution2();
// asyncSolution3();
