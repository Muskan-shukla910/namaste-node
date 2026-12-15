const fs=require("fs");
setImmediate(()=> console.log("setImmediate"));

setTimeout(()=>console.log("Timer expired"),0);

Promise.resolve(()=>console.log("Promise "));

fs.readFile("./file.txt","utf-8",()=>{
    setTimeout(()=> console.log("2nd Timer ...."));
    process.nextTick(()=> console.log("2nd nextTick"));
    setImmediate(()=> console.log("Set Immediate"));
    console.log("File reading CB");

});

process.nextTick(()=>{
    console.log("Next tick");
});

console.log("Last line of the code");

