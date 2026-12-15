const fs=require("fs");
const a=100;
setImmediate(()=>{
    console.log("SetImmedirate");
    
});

Promise.resolve(()=>console.log("Promise resoled"));

fs.readFile("./file.txt","utf-8",()=>{
    console.log("File is reading here ");
})

setTimeout(()=>console.log("Set Timeout"));
process.nextTick(()=> console.log("process.nextTixk")
);

function printA(a){
    console.log(`a = ${a}`);
    
}
printA(a);
console.log(`a will be printed in last line ${a}`);
