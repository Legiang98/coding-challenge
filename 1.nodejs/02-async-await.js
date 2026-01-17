// Async/Await Exercises
// Run this file with: node 02-async-await.js

console.log('=== Async/Await Exercises ===\n');

// Helper function to simulate async operations
function delay(ms, value) {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}

// Exercise 1: Basic async/await
// TODO: Convert this promise-based function to use async/await
function exercise1Promise() {
  return delay(1000, 'Hello')
    .then(result => {
      console.log(result);
      return result;
    });
}

async function exercise1() {
  console.log('Exercise 1: Basic async/await');
  const result = await delay(1000, 'Hello')
  console.log("Wait a moment...")
  console.log(result);
}

// Exercise 2: Sequential async operations
// TODO: Create an async function that:
// 1. Waits for 500ms and gets the value 10
// 2. Then waits for 300ms and adds 5
// 3. Then waits for 200ms and multiplies by 2
// 4. Returns the final result (should be 30)
function getValue(value) {
  console.log(`Value is ${value}`)
  return value;
}

function addValue(value, add) {
  console.log(`Adding ${value} with ${add}`);
  const result = value + add;
  console.log(`After adding: ${result}`);
  return result;
}

function multiplyValue(value, multiplier) {
  console.log(`Multiplying ${value} with ${multiplier}`);
  const result = value * multiplier;
  console.log(`After multiplying: ${result}`)
  return value * multiplier;
}

async function exercise2() {
  console.log('\nExercise 2: Sequential async operations');
  let value = 10;
  value = await delay(500, value);
  value = await delay(300, value + 5);
  value = await delay(200, value * 2);
  return value;
}

// Exercise 3: Parallel async operations
// TODO: Create an async function that runs three delay operations in parallel
// and returns the sum of their results
// Hint: Use Promise.all with async/await
async function exercise3() {
  console.log('\nExercise 3: Parallel async operations');
  const promise1 = delay(100, 5);
  const promise2 = delay(200, 10);
  const promise3 = delay(150, 15);
  const result = await Promise.all([promise1, promise2, promise3]) 
  //   .then( value => {
  //     // const result = promise1 + promise2 + promise3;
  //     console.log("Result of all promises: ", value);
  //   }
  // )
  sum = result.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0);
  return sum;
}

// Exercise 4: Error handling with try/catch
// TODO: Create an async function that handles both success and error cases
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

async function exercise4() {
  console.log('\nExercise 4: Error handling with try/catch');
  try {
    const result = await mayFail();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

// Exercise 5: Async iteration
// TODO: Create an async function that processes an array of numbers
// For each number, wait for (number * 100)ms and then log it
async function exercise5() {
  console.log('\nExercise 5: Async iteration');
  const numbers = [1, 2, 3, 4];
  for (const num of numbers) {
    const result = await delay(num + 100, ".");
    console.log(result)
  }
}

// Exercise 6: Async function returning values
// TODO: Create an async function that fetches user data
// Simulate an API call that returns a user object after 1 second
async function loading() {
  process.stdout.write('\n Loading ');
  const numbers = [1, 2, 3, 4];
  for (const num of numbers) {
    await delay(num * 100);
    process.stdout.write(".");
  }
  console.log();
}

async function fetchUser(userId) {
  const success = false;
  console.log(`Fetching user id ${userId} `);
  await loading();
  const result = await delay(500, success);
  return result;
}

async function exercise6() {
  console.log('\nExercise 6: Async function returning values');
  const result = await fetchUser(1234);
  console.log(result);
  return result;
}

// Exercise 7: Combining multiple async operations
// TODO: Create an async function that:
// 1. Fetches user data (simulate with delay)
// 2. Then fetches user's posts using the userId (simulate with delay)
// 3. Then fetches comments for the first post (simulate with delay)
// 4. Returns all the data combined
async function exercise7() {
  console.log('\nExercise 7: Combining multiple async operations');
  const p1 = await exercise6();
  const result = await Promise.all([p1])
  return result;
}

// Uncomment to test your solutions:
// exercise1();
// exercise2().then(result => console.log('Result:', result));
// exercise3().then(result => console.log('Sum:', result));
// exercise4();
// exercise5();
// exercise6();
exercise7().then(data => console.log('Combined data:', data));
