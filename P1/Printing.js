console.log("Hello"); //Does have built-in line break tag

process.stdout.write("World is good "); // Does not have built-in line break tag
process.stdout.write("World is good ");
console.log();

console.table({ name: "Raj", age: 25 }); // Print the thing in table format
console.table([
  { name: "Raj", age: 25 },
  { name: "Sham", age: 55 },
]);

console.warn("This is a warning message"); // Give a warning message
