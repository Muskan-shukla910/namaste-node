// require("./xys.js");

// common js 
// const { name,calculateSum } =require("./calcualte/sum");
// const {Multiply}=require("./calcualte/multiply");
// const {Cube}=require("./calcualte/cube");

// now in a one line we import index.js

const {calculateSum,Multiply,Cube,name}=require("./calcualte");
// EJS export
// import { name,calculateSum } from "./sum.js";

// how to acess data.json
const data=require("./data.json");
console.log(data);

var a="Muskan";
console.log(a);
console.log(name);

calculateSum(2,3);
Multiply(10);
console.log(Cube(2));

// console.log(globalThis);
// console.log(this);  //empty object
// console.log(globalThis==global);

