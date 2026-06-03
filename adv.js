// primary data types = int, float, char, boolean, double

// secondary data types = array, object, json

let array = [2, 4, 6, 8];

let student1 = {
  name: "A",
  age: 20
};

// json => array of objects
let users1 = [
  { name: "A", age: 20 },
  { name: "B", age: 25 }
];

// == vs ===
let a = 2;
let b = "2";
console.log("check:", a == b);
// == compares only value & === compares the data type

// Higher order functions

// .map
let nums = [1, 2, 3];
let result = nums.map(n => n * 3);
console.log(result);

let users = [
  { name: "A", age: 20 },
  { name: "B", age: 15 }
];

let formatted = users.map(user => {
  return {
    username: user.name,
    isAdult: user.age >= 18
  };
});

console.log(formatted);

console.log("------------------------------");
console.log("Filter functions");

let numbers = [1, 2, 3, 4];
let even = numbers.filter(n => n % 2 === 0);
console.log(even);

let participants = [
  { name: "A", active: true },
  { name: "B", active: false }
];

let activeparticipants = participants.filter(participant => participant.active);
console.log(activeparticipants);

console.log("------------------------------");
console.log("Reduce functions");

let digits = [1, 2, 3];
let sum = digits.reduce((acc, val) => acc + val, 0);
console.log(sum);

let cart = [
  { item: "A", price: 100 },
  { item: "B", price: 200 }
];

let total = cart.reduce((sum, product) => {
  return sum + product.price;
}, 0);

console.log(total);

console.log("------------------------------");
console.log("For Each");

let arr = [1, 2, 3];
arr.forEach(n => console.log(n + 1));

// Assign random ID
let users5 = [
  { name: "Alice" },
  { name: "Bob" }
];

users5.forEach(user => {
  user.id = Math.floor(Math.random() * 6);
});

console.log(users5);

console.log("------------------------------");
console.log("Find => .find()");

let nums4 = [1, 2, 3];
let res = nums4.find(n => n > 1);
console.log(res);

let users4 = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

let user2 = users4.find(u => u.id === 2);
console.log(user2);

console.log("------------------------------");
console.log("Some() & every()");

let ar = [1, 2, 3];
let res1 = ar.some(n => n > 2);
console.log(res1);

let users10 = [
  { active: true },
  { active: false }
];

let allActive = users10.every(u => u.active);
console.log(allActive);