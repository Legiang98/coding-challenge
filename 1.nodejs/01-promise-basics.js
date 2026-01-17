// Promise Basics Exercises
// Run this file with: node 01-promise-basics.js

console.log('=== Promise Basics Exercises ===\n');

// Exercise 1: Create a simple promise
// TODO: Create a promise that resolves with the string "Success!" after 1 second
function exercise1() {
  console.log('Exercise 1: Creating a simple promise');
  const promise = new Promise((resolve, reject) => {
    const Success = true
    if (Success) {
      resolve("Done!");
    } else {
      reject("Failed!");
    }
  })
  promise 
  .then(
    success => {
      console.log("Promise status: fullfiled");
      console.log("Values:", success)
      return success;
    }
  )
  .then(
    after_success => {
      console.log("after success: next...")
      console.log("values:", after_success)
    }
  )
  .catch(error => {
    console.log("Promise status: Failed");
    console.log("Reason:", error)
  })
  .finally(() => {
    console.log("Final commit")
  })
}

// Exercise 2: Promise that rejects
// TODO: Create a promise that rejects with an error "Failed!" after 500ms
function exercise2() {
  console.log('\nExercise 2: Creating a promise that rejects');
  
}

// Exercise 3: Chaining promises
// TODO: Create a promise chain that:
// 1. Starts with a promise that resolves with the number 5
// 2. Multiplies it by 2
// 3. Adds 10 to the result
// 4. Logs the final result (should be 20)
function exercise3() {
  console.log('\nExercise 3: Chaining promises');
  const promise = new Promise((resolve, reject) => {
    let number = 5
    resolve(number)
  })
  promise.then(
    number => {
      console.log(`Step 1: Current number is ${number}`);
      console.log("*** We are multiplying it with 2");
      return number * 2;
    }
  )
  .then(
    number => {
      console.log(`Step 2: Add 10 to number ${number}`)
      return number + 10;
    }
  )
  .then(
    number => {
      console.log("Get the final result:", number)
    }
  )
}

// Exercise 4: Promise.all
// TODO: Create three promises that resolve after different times (100ms, 200ms, 300ms)
// Use Promise.all to wait for all of them and log the results
function exercise4() {
  console.log('\nExercise 4: Using Promise.all');
  const promise_1 = new Promise((resolve,reject) => {
    setTimeout(() => {
      const success = true 
      if (success) {
        console.log("resolve after 100ms")
        resolve("p1 done")
      } else {
        console.log("resolve after 100ms")
        reject("p1 failed")
      }
    }, 100);
  }) 
  const promise_2 = new Promise(resolve => {
    setTimeout(() => {
      console.log("resolve after 200ms")
      resolve("p2 done")
    }, 200);
  })
  const promise_3 = new Promise(resolve => {
    setTimeout(() => {
      console.log("resolve after 300ms")
      resolve("p3 done")
    }, 300);
  })
  Promise.all([promise_1, promise_2, promise_3])
    .then(value => {
      console.log(value)
    })
    .catch(error => {
      console.log(error)
    })
}

// Exercise 5: Promise.race
// TODO: Create three promises with different delay times
// Use Promise.race to get the result of the fastest one
function exercise5() {
  console.log('\nExercise 5: Using Promise.race');
  const p1 = new Promise ((resolve,reject) => { 
    const success = true
    if (success) {
      setTimeout(() => {
        console.log("p1 resolved after 400ms")
        resolve("p1 done")
      }, 400);
    } else {
      reject("p1 failed")
    }
  })
  const p2 = new Promise ((resolve,reject) => { 
    const success = true
    if (success) {
      setTimeout(() => {
        console.log("p2 resolved after 100ms")
        resolve("p2 done")
      }, 100);
    } else {
      reject("p2 failed")
    }
  })
  const p3 = new Promise ((resolve,reject) => { 
    const success = true
    if (success) {
      setTimeout(() => {
        console.log("p3 resolved after 200ms")
        resolve("p3 done")
      }, 200);
    } else {
      reject("p3 failed")
    }
  })
  Promise.race([p1,p2,p3])
    .then(value => {
      console.log("Values", value)
    })
    .catch(error => {
      console.log(error)
    })
}

// Exercise 6: Error handling with .catch()
// TODO: Create a promise that randomly resolves or rejects
// Handle both cases appropriately
function exercise6() {
  console.log('\nExercise 6: Error handling with .catch()');
  
}

// Uncomment to test your solutions:
// exercise1();
// exercise2();
// exercise3();
// exercise4();
// exercise5();
exercise6();
