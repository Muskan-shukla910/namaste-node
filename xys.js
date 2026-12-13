
console.log("Very importabnt js code");

function c() {
    let a = "muskan";
    function b() {
        console.log("SHukla");

    }
}
// console.log(a);  // we cannot acess this becoz it has function scope. so access it only their scope simillary happes when you call require
//  When you call require
// All the code of the module wraps into a function . And then it will become a very special function which known as  IIFI();
// this is very intresting concept in js IIFI means Immediatyly Invoked function Expression 
// Lets Create it 
// Syntax
(
    function () {

    }
)();

// How do you get acess module.exports
// It proveded by Node js and It passed inside IIFI
// (function (module) {
//     function c() {
//         let a = "muskan";
//         function b() {
//             console.log("SHukla");

//         }
//     }
// }());