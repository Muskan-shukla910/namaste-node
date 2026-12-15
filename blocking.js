const crpto = require("crypto");

console.log("Hello World !");
var a = 1000;
var b = 1000;
// pbkdf2(Password Base Key Derivations Fnction)
// Syncronos function -WILL BLOCK THE MAIN THREAD USE IT

crpto.pbkdf2Sync("muskan", "salt", 10000, 50, "sha512");
console.log("First key gernarted");

crpto.pbkdf2("muskan", "salt", 9000000, 50, "sha512", (err,key) => {
    console.log("second key gernarted");
});

function multipy(a, b) {
    return a * b;
}
const c = multipy(a, b);
console.log(c);
