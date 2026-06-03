// Synchronous vs Asynchronous

console.log("A")
console.log("B")
console.log("C")

console.log("--------------------")

console.log("Start");

setTimeout(() => {
    console.log("Delayed")
}, 1000);

console.log("End")

setTimeout(() => console.log("Hello after 2s"), 2000);

function orderFood(){
    console.log("Order placed");

    setTimeout(() => {
        console.log("Food delivered")
    }, 3000)
}

orderFood();