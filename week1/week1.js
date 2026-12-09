
// Constants and Variables
const PI = 3.14;
let radius = 3;

console.log("PI:", PI);
console.log("Radius:", radius);

radius = 5;
console.log("New radius:", radius);

let area = PI * radius * radius;
console.log("Area:", area);


// Type Coercion
const one = 1;
const two = "2";

console.log("Addition:", one + two);
console.log("Number addition:", one + Number(two));
console.log("Subtraction:", two - one);


// Global and Block Scope
let course = "CSE131";

if (true) {
  let student = "John";

  console.log("Course inside block:", course);
  console.log("Student inside block:", student);
}

console.log("Course outside block:", course);

// student cannot be used outside the if block
// console.log(student);
