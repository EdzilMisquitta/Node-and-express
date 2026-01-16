const EventEmitter = require("events");
const Emitter = new EventEmitter();

Emitter.on("error", (error) => {
  console.warn(`The Message : ${error.message}`);
});
Emitter.emit("error", new Error("Something went wrong"));
