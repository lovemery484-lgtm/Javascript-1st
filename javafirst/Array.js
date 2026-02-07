//Arrays
const fruits = ['apple', 'banana', 'cherry', 'date'];
//console.log(fruits);
fruits.push('elderberry') // Add 'elderberry' to the end;
console.log(fruits);// Add 'elderberry' to the end
console.log(fruits.length); // Get the length of the array
fruits.splice(2, 1);// Remove 'cherry' at index 2
//fruits.pop("apple");// Remove the last element
//fruits.unshift("fig");// Add 'fig' to the beginning
//fruits.shift("date");// Remove the first element
/*
for (let fruit of fruits) {
  console.log(fruit);
}
//uses of for in and for of loops 
  for (let fruit in fruits) {
  console.log(fruits[fruit]);
} 
//Loops
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
//Conditional Statements
const favoriteFruit = 'banana'; 
if (fruits.includes(favoriteFruit)) {
  console.log(`I love ${favoriteFruit}!`);
}//Conditional Statements
else {
  console.log(`${favoriteFruit} is not my favorite fruit.`);
}

//Number Comparison
let num = 5;  
if (num > 0) {
  console.log("The number is positive");
} 
else if (num < 0) { 
  console.log("The number is negative");
} 
else {
  console.log("Zero is neither positive nor negative");
}
*/  
indexOf('banana'); // Find the index of 'banana'
console.log(fruits);

fruits.sort(); // Sort the array
console.log(fruits);

fruits.reverse(); // Reverse the array
console.log(fruits);
const citrusFruits = fruits.slice(1, 3); // Get a sub-array of citrus fruits
console.log(citrusFruits);
const allFruits = fruits.concat(['fig', 'grape']); // Concatenate with another array
console.log(allFruits);
const fruitString = fruits.join(', '); // Join array elements into a string
console.log(fruitString);
const numericArray = [10, 5, 8, 1, 7];
numericArray.sort((a, b) => a - b); // Sort numerically
console.log(numericArray);    
const doubledFruits = fruits.map(fruit => fruit.toUpperCase()); // Map to uppercase
console.log(doubledFruits);   
const filteredFruits = fruits.filter(fruit => fruit.length > 5); // Filter by length
console.log(filteredFruits);   
const totalLength = fruits.reduce((total, fruit) => total + fruit.length, 0);
console.log(totalLength); // Reduce to total length of all fruit names
// Find the first fruit that starts with 'b'
const foundFruit = fruits.find(fruit => fruit.startsWith('b'));
console.log(foundFruit);
// Check if all fruits have more than 3 letters
const allLongFruits = fruits.every(fruit => fruit.length > 3);
console.log(allLongFruits);
// Check if some fruits have more than 6 letters
const someLongFruits = fruits.some(fruit => fruit.length > 6);
console.log(someLongFruits);
slice(start[deleteCount, item1, item2,  itemN]); // Splice to add/remove items
 let arr=[1,2,3,4,5];
 arr.splice(2,1,'a','b'); //starting at index 2, remove 1 element and add 'a' and 'b'
 console.log(arr); // Output: [1, 2, 'a', 'b', 4, 5]

slice()

//Transform the array into a new array containing the squares of each number
const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(num => num * num);
console.log(squares); // Output: [1, 4, 9, 16, 25];
let sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);// Calculate the sum of all numbers in the array
console.log(sum); // Output: 15
// --- IGNORE ---
//End of Arrays

