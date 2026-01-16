const fs = require("node:fs");
const contents = fs.readFileSync("mynotes.txt", "utf-8");
console.log(contents);
fs.writeFileSync("mynotes.txt", "Hey this is football lover", "utf-8");
fs.appendFileSync("mynotes.txt", "\n\n this new text", "utf-8");
fs.mkdirSync("UCL/PL/LG", { recursive: true });
fs.rmdirSync("UCL");
