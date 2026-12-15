
const fs = require("fs");
const https = require("https");
var a = 102090;
var b = 19008;
console.log("Hello World !");

// syncronus (if this file takes 100ms to return still main thred will be wait to complete it .. it will block the main thread)
fs.readFileSync("./file.txt","utf-8");
console.log("This will execute only after file read");
https.get("https://jsonplaceholder.typicode.com/posts/1",
    (res) => {
        // console.log(res);
        // console.log(res?.secret);
        console.log("data fetched successfullyy !! ");
    });
setTimeout(() => {
    console.log("setTimeout after 5 seconds ");
}, 5000);

// Async (V8 engline transfer to the libuv when fs returns then it will gives back to v8  )
fs.readFile("./file.txt", "utf8", (err, data) => {
    console.log("File Data", data);
});

function multipy(x, y) {
    const res = a * b;
    return res;
}

const c = multipy(a, b);
console.log(c);
