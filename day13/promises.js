let p = new Promise((resolve) => {
    resolve("done")
})
p.then(console.log)

function getData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("data is in server")
        },1000) 
    })
}
getData().then(data => console.log(data))


console.log("-------------------")
function step1(){
    return Promise.resolve("step1")
}
function step2(){
    return Promise.resolve("step2")
}
step1()
.then(res =>  {
    console.log(res);
    return step2()
    
})
.then(res=> 
    console.log(res))

