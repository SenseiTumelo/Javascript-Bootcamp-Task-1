let num = 2;
let floatNum = 3.14;   
let sum = num + floatNum;
let diff = num - floatNum;
let prod = num * floatNum;
let quotient = num / floatNum;
let exponent = num ** 2;
let modulus = num % 2;

let x = 8;
let y = 12;

let a = true;
let b = false;

let p = 10;



console.log("The sum is: " + sum);
console.log("The difference is: " + diff);
console.log("The product is: " + prod);
console.log("The quotient is: " + quotient);
console.log("The exponent is: " + exponent);
console.log("The modulus is: " + modulus); 

console.log("x is greater than y: " + (x > y));
console.log("x is less than or equal to y: " + (x <= y));
console.log("x is equal to y: " + (x == y));
console.log("x is less than y: " + (x < y));
console.log("x is not equal to y: " + (x != y));

console.log((a && b));
console.log((a || b));
console.log(!a);

p += 5; // p is now 15
console.log("p is now: " + p);
p -= 3; // p is now 12
console.log("p is now: " + p);
p *= 2; // p is now 24
console.log("p is now: " + p);
p /= 4; // p is now 6
console.log("p is now: " + p);
p %= 5; // p is now 1
console.log("p is now: " + p);