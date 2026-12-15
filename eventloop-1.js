const fs = require("fs");
/*
Last line will be printed
Process tick 1
Process tick 2
Process tick 3
first Promise resolved
Second promise resolve
Muskan
SetImmediate fnction executed
file reading CB
*/
var a=100000000000000000000;
var b=199999999999999999;
setTimeout(() => console.log("Muskan"));

setImmediate(() => console.log("SetImmediate fnction executed"));

// Promise.resolve(() => {
//     console.log(" first Promise resolved ");
//     Promise.resolve(() => {
//         console.log("Second promise resolve");
//     })
// });

Promise.resolve(()=> console.log("Promise Resolved"));

process.nextTick(() => {
    console.log("Process tick 1");
    (
       process.nextTick(() => {
            console.log("Process tick 2");
            (
                process.nextTick(() => {
                    console.log("Process tick 3");
                }
            )
            )
        }
    )
    )
})


fs.readFile("./file.txt","utf-8",()=>{
    console.log("file reading CB");
})

function multipy(a,b){
    return a*b;
}
console.log(multipy(a,b));

console.log("Last line will be printed");
