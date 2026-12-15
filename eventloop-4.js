const fs = require("fs");

console.log("Hello ...");

setTimeout(() => console.log("SetTimeout "));
setTimeout(() => console.log("Timer Expire"), 1000);


setTimeout(() => {
    setTimeout(() => {
        console.log("set Time out after 4 seconds");

    },0);
    console.log("set Time out after 2 seconds");
},0);

fs.readFile("./file.txt", "utf-8", () => {
    console.log("File is readed");
})

// It has highest priority .. it will always execute first no matter how much netsted it will untill execute , there will be a single nextTick exist.
process.nextTick(() => {
    process.nextTick(() => {
        console.log("inner nextTick1");
        process.nextTick(() => {
            console.log("inner nextTick2");
        })
    });
    console.log("nextTick");
    
});