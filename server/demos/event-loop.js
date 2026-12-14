

console.log("1. sync: start");

setTimeout(() => console.log("7. macrotask: setTimeout with 0 delay"), 0);

Promise.resolve().then(() => console.log("4. microtask: promise .then"));

queueMicrotask(() => console.log("5. microtask: queueMicrotask"));

(async () => {
  console.log("2. sync: inside the async function, before await");
  await null;
  console.log("6. microtask: code after await");
})();

console.log("3. sync: end of the file");

