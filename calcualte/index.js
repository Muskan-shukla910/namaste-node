// when we have 100000000000 files .., then we will make a separate module for simmilar files , we grup module ,, it makes our code clean and easy to read

 const { name,calculateSum } =require("./sum");
const {Multiply}=require("./multiply");
const {Cube}=require("./cube");

module.exports={calculateSum,Multiply,Cube,name};