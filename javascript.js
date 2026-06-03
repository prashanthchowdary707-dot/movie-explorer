// Variables
let name = "John";
console.log(name);

let name1 = "Nethra";
let loginCount = 5;

if (loginCount > 3) {
  console.log(name1 + " is an active user");
}

// Data Types
let age1 = 26;
let isStudent = true;
let grade = "A";

// Operators
let a = 10;
let b = 5;
let sum = a + b;
console.log(sum);

// Price Calculation
let price = 1000;
let discount = 20;

let finalprice = price - (price * discount / 100);
console.log("Final Price:", finalprice);

// Conditionals
let age = 16;

if (age > 18) {
  console.log("You are eligible to drive");
} else {
  console.log("You are not eligible");
}

// Login Check
let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
  console.log("Success");
} else {
  console.log("invalid");
}

// Loops

// For loop
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Count even numbers
let sum1 = 0;

for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    sum1 += 1;
  }
}

console.log("Sum:", sum1);

// While loop
let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

// Switch case
let day = 2;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Invalid day");
}