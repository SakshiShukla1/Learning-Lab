
function createCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}
 
function rateLimiter(fn, limit) {
  let lastCalled = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCalled < limit) {
      return 'Rate limit exceeded';
    } else {
      lastCalled = now;
      return fn(...args);
    }
  };
}
 
function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache[key]) {
      return cache[key];
    } else {
      const result = fn(...args);
      cache[key] = result;
      return result;
    }
  };
}



// Step 1: Make a simple function

function sayHello() {
    return "Hello!";
}

// Step 2: Limit that function to once every 2 seconds (2000 milliseconds)
const limitedHello = rateLimiter(sayHello, 2000);

// Step 3: Call it in the browser console or Node.js
console.log(limitedHello()); // First call — works: "Hello!"

setTimeout(() => {
    console.log(limitedHello()); // Called after 1 second — too soon!
}, 1000);

setTimeout(() => {
    console.log(limitedHello()); // Called after 2.5 seconds — allowed again
}, 2500);



//Examples 

function greet(name) {
    return "Hello, " + name;
}

const limitedGreet = rateLimiter(greet, 3000);

console.log(limitedGreet("Alice")); // → fn("Alice") → "Hello, Alice"

// Behind the scenes:

// fn = greet

// args = ["Alice"]

// fn(...args) becomes greet("Alice")





// What is ...args?
// This is called the rest operator in JavaScript.

// 👉 It means: “Accept any number of arguments and put them in an array.”

function test(...args) {
  console.log(args);
}

test(1, 2, 3); // logs: [1, 2, 3]



// What is Memoization?
// 🧠 Memoization = Remembering Past Answers
// Memoization is when a function remembers the result for a certain input, so it doesn't have to recalculate it again.

// Concept	Meaning
// memoize(fn)	Wraps your function to remember answers
// cache	Stores inputs & outputs like a dictionary
// ...args	Accepts any number of inputs
// fn(...args)	Calls original function with those inputs
// JSON.stringify	Makes a string key to store in the cache