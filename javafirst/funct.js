function greet(Name="Guest") {
  console.log("Hello"    + Name );
  console.log(`Hello, Wellcome to woldia univevrsity ${Name}`);

}
//call the function
greet("Andit");
greet("      ");
greet("John");
greet("Alice");
greet("Sara");

//function addition 
 function add(a,b){
  return a + b; //function with return value
 }
  let sum = add(5,10);
  console.log("Sum is: " + sum);//print sum

  let result = add(20,30);
  console.log("Result is: " + result);//

  const product=function(c, d) {
    return c * d;
  }
 console.log("Product is: " + product(4,5));
 console.log("product is: " + product(7,8));

  //Arrow function
  const subtract = (x, y) => x - y;
  
  console.log("Subtraction is: " + subtract(10, 5));
  console.log("Subtraction is: " + subtract(20, 8));

  //Function to check even or odd
  function isEven(number) {
    return number % 2 === 0;
  }   
  console.log("Is 4 even? " + isEven(4));
  console.log("Is 7 even? " + isEven(7));
  console.log("Is 10 even? " + isEven(10));
  console.log("Is 15 even? " + isEven(15));

  //Function to find the maximum of two numbers with arrow function
  const maxArrow = (a, b) => (a > b) ? a : b;
  console.log("Max between 10 and 20: " + maxArrow(10, 20));
  console.log("Max between 30 and 25: " + maxArrow(30, 25));
  console.log("Max between -5 and -10: " + maxArrow(-5, -10));

 //Function to find the maximum of two numbers
  function max(a, b) {
    return (a > b) ? a : b;
  }
  console.log("Max between 10 and 20: " + max(10, 20));
  console.log("Max between 30 and 25: " + max(30, 25));
  console.log("Max between -5 and -10: " + max(-5, -10));



