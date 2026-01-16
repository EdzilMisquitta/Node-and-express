const EventEmitter = require("events");
const Emitter = new EventEmitter();
Emitter.on("Greet", (name) => {
  console.log(`Hello ${name}`);
});

Emitter.on("Warning", (Message) => {
  console.log(`Hey Note this : ${Message}`);
});

Emitter.once("Hiring", (user) => {
  console.log(`You got hire : ${user}`);
});
Emitter.emit("Greet", "Raj");
Emitter.emit("Warning", "Dont go in the sea");
Emitter.emit("Hiring", "Sham karan");
Emitter.emit("Warning", "Dont go in the sea"); /// one run one time
Emitter.emit("Hiring", "Sham karan");
