const operation = function (a, b) {
  return a + b;
}
console.log(operation(5, 3))

// --------------------------------

// Arrow functions

let add = (a, b) => a + b
console.log(add(2, 3))

function xyz(a, b) {
  let add = (a, b) => a - b;
  return add(a, b);
}
console.log(xyz(5, 3))

let nums = [1, 2, 3];
let squares = nums.map(n => n * n);
console.log(squares)

// --------------------------------

// Parameters and default values

function greet(name = "Guest") {
  console.log(name)
}
greet()

function order(item, quantity = 1, price = 100) {
  return quantity * price
}
console.log(order("Book", 3))

// --------------------------------

// Rest and Spread operators

let arr = [1, 2, 3]
let arr2 = [...arr, 4, 5]
console.log(arr2)

// function sum(...nums){
//   return nums.reduce((a,b) => a+b)
// }
// console.log(sum(1,2,3))

// --------------------------------

// Callback functions

function greet2(name, cb) {
  cb(name)
}
greet2("john", console.log)

function process(data, success, failure) {
  if (data) {
    success(data);
  } else {
    failure("Error")
  }
}

process("Data", console.log, console.error)

console.log("------------------------------------------------")

function onEven(n) {
  console.log(n + " is Even")
}

function onOdd(n) {
  console.log(n + " is Odd")
}

function checkNumber(num, onEven, onOdd) {
  if (num%2 == 0) {
    onEven(num)
  } else {
    onOdd(num)
  }
}

checkNumber(8, onEven, onOdd)

console.log("------------------------------------------------")