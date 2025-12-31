function stringToNumber(input) {
   const num = Number(input);
   if(isNaN(num)){
       return "Not a number";
   } else{
       return num;
   }
  
}

function flipBoolean(input) {
    return !Boolean(input);
}

function whatAmI(input) {
    const num = Number(input);
    if(!isNaN(num)){
        return "I'm a number!";
    } else if(typeof input === 'string'){
        return "I'm a string!";
    } else{
        return "another number!";
    }
    
}

function isItTruthy(input) {
    if (input){
        return "It's truthy!";
    } else {
        return "It's falsey!";
    }
}




function filterNumbers(arr) {
  return arr.filter(item => typeof item === 'number' );
}

function reverseArray(arr) {
  return arr.reverse();
}

function findMax(arr) {
  return Math.max(...arr);
}

function removeDuplicates(arr) {
  return [...new Set(arr) ];
}

function flattenArray(arr) {
  return arr.flat(Infinity);
}

function sumOfN(n) {
  let sum =0;
  for(let i = 1; i <= n; i++){
    sum += i;  
  }
  return sum;
}

function printMultiplicationTable(n) {

  let table = [];

   for(let i = 1; i <= 10; i++){
    table.push(`${n} * ${i} = ${n*i}`);
   }
  return table;
}

function countVowels(str) {


  let vowels = "aeiouAEIOU";

  let count = 0;

  for(let char of str){
    if(vowels.includes(char)){
        count++;
    }  
  }
  return count;
}


const squareNumbers = (arr) => arr.map(num => num * num);

const filterEvenNumbers = (arr) => arr.filter(num => num % 2 === 0);

const sumPositiveNumbers = (arr) => arr.filter(x => x > 0).reduce((sum , x) => sum + x , 0);

const getNames = (arr) => arr.map(obj => obj.name);

const findLongestWord = (arr) => arr.reduce((longest, word) => word.length > longest.length ? word : longest, '');


// Functional Constructor and Errors

// Task 1: Create a Functional Constructor
// Create a functional constructor Person that takes name and age as parameters. 
// Add a method greet() to the constructor that returns "Hello, my name is [name]".
// Task 2: Handle Errors
// Modify the Person constructor to throw an error if the age is not a positive number.

function Person(name, age) {
  if (age <= 0) {
    throw new Error('Age must be a positive number');
  }
 
  this.name = name;
  this.age = age;
 
  this.greet = function() {
    return `Hello, my name is ${this.name}`;
  };
}

