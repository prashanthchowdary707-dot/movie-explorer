async function test(){
   return "Hello"
}
test().then (console.log)


async function getData() {
    try {
    let res=await fetch("https://fakestoreapi.om/users");
    let data = await res.json();
    console.log(data)
}catch(err){
    console.log("error", err)
}
}
getData()