const { log, Console } = require("console");
const EventEmitter = require("events");
class Chat extends EventEmitter {
  sendMessage(Message) {
    console.log(`This is the Message : ${Message}`);
    this.emit("Java", Message);
    this.emit("Python", "Mainly used for AI/ML");
  }
}
const Chat1 = new Chat();

Chat1.on("Java", (Message) => {
  console.log(`JAVA :The Message is: ${Message}`);
});

Chat1.on("Python", (Message) => {
  console.log(`PYTHON :The Message is :${Message}`);
});
Chat1.sendMessage("This is used in Big company");
