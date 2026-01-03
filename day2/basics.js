console.log("hello world");
console.warn("error");
//document.write("welcome to javascript");

//const KEYWORD
const pi = 3.14; //using const the vaiable can be defined only once and the value cannot be changed
console.log(typeof pi);

//var KEYWORD
var myname; //var has global scope

myname = "dhananjay";
console.log(myname);
myname = "djr";
console.log(myname);
//allows you to redeclare same variable again
var myname = "zzz";
console.log(myname);
//let KEYWORD
let profession = "trainer";
profession = "trainer2";
console.log(profession);
//does not allow you to redeclare the same variable again
// let profession = "TRAINER4" ----> !!!ERROR

//operations
console.log(2 * 5);
console.log(2 ** 5);

//assignment operations
let a = 2;
a += 3;
console.log(a);

//boolean operation
let flag1 = true;
let flag2 = false;

console.log(typeof flag1);

console.log(flag1 || flag2);
console.log(flag1 && flag2);
console.log(!flag1);

let c = 10;
let d = "10";
console.log(d == c); //value comparison
console.log(d === c); //value and type comparison

//conditional statements
let x = 10;
let y = 20;
if (x > y) {
  console.log(`${x} is greater than ${y}`);
} else if (y > x) {
  console.log(`${y} is greater than ${x}`);
} else {
  console.log(`${x} is equal to ${y}`);
}

let time = new Date().getHours();

console.log(time);

if (time < 12) {
  console.log("good morning");
} else if (time > 12 && time < 16) {
  console.log("good afternoon");
} else if (time > 16) {
  console.log("good evening");
}

//LOOP
let sum = 0;
let evenSum = 0;
for (let i = 0; i <= 10; i++) {
  sum += i;
  if (i % 2 == 0) {
    evenSum += i;
  }
}

console.log(`sum: ${sum}`);
console.log(`evenSum: ${evenSum}`);

//objects
let student = {
  name: "djr",
  age: 21,
};
console.log(student);
console.log(student.name);
console.log(student.age);

//arrays

let seasons = ["winter", "summer", "autumn", "monsoon"];
console.log(seasons.length);
console.log(seasons[0]);

for (let i = 0; i < seasons.length; i++) {
  console.log(seasons[i]);
}
//undefined is also a valid datatype in js

//FUNCTIONS

function Sum(n) {
  let sum = 0;
  let evenSum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
    if (i % 2 == 0) {
      evenSum += i;
    }
  }
  console.log("this is funtion");
  console.log(`sum: ${sum}`);
  console.log(`evenSum: ${evenSum}`);
}
Sum(19);
//arrow funtion
// let age = ()=>{
//     return 21;
// }

// console.log(age())

function eligible(age) {
  if (age > 18) return true;
  else return false;
}

let vote = eligible(20);

if (vote) {
  console.log(" You are eligible");
} else {
  console.log("You are not eligible");
}

//an array of objects

const employees = [
  { name: "john doe", age: 21 },
  { name: "jane doe", age: 22 },
  { name: "djr", age: 23 },
];

employees.forEach(display);

function display(val) {
  console.log(val);
}

let numbers = [10, 20, 30, 40, 50];

numbers.forEach(addFive);

function addFive(val) {
  console.log(val + 5);
}

//ARROW FUNCTIONS
let product = (a, b) => a * b;

console.log(product(5, 10));

let sumEven = (n) => {
  let even = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 == 0) {
      even += i;
    }
  }
  return even;
};

console.log(sumEven(3));

let p1 = document.getElementById("demo1");
let p2 = document.getElementById("demo2");
let p3 = document.getElementById("demo3");

p1.innerHTML = "<h2>This is h2</h2>";
p2.textContent = "This is using textContent";
p3.innerText = "This is using innnertext";

let p4 = document.getElementById("demo4");
let p5 = document.getElementsByClassName("testClass");

for (i = 0; i < p5.length; i++) {
  p4.textContent = p5[i].textContent;
}

const p6 = document.querySelector(".queryClass");
p6.textContent = "This is done using querySelector";

function displayDate() {
  const item = document.getElementById("demo5");
  const today = new Date();
  console.log(today);
  item.innerHTML = today.toString();
}
