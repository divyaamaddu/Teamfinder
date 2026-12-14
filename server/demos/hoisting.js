


console.log("var before assignment:", a);
var a = 5;
console.log("var after assignment:", a);

// 2) function declaration: fully hoisted, so it can be called early
console.log("function declaration:", sayHi());
function sayHi() {
  return "hi (works before the line)";
}

// 3) let and const: hoisted but in the temporal dead zone
try {
  console.log(b);
} catch (e) {
  console.log("let before declaration ->", e.name);
}
let b = 10;

try {
  console.log(c);
} catch (e) {
  console.log("const before declaration ->", e.name);
}
const c = 20;

// 4) function expression: only the var is hoisted, not the function
try {
  greet();
} catch (e) {
  console.log("function expression before line ->", e.name);
}
var greet = function () {
  return "hello";
};

