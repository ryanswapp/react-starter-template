// Primitive data type JS (bbnnssu) Boolean, Bigint, Number, Null, symbol, string, undefined
let a = null;
let b = 597;
let c = true;
let d = BigInt("657");
let e = "harry";
let f = Symbol("I am i nice symbol")
let g = undefined;
let h = true;
let i = false;

console.log(a, b, c, d, e, f, g)
console.log(typeof d)

// object in js Non primitive data type
// 1. Arrays
let arr = [1, 2, "harry", null, true, BigInt("456")];
console.log(arr);
console.log(typeof arr);

// 2. Object Literals
const item = {
   "Harry": true,
   "subh": 19,
   "sahil": false,
   "Rahul": undefined,
}
console.log(item["Harry"]);