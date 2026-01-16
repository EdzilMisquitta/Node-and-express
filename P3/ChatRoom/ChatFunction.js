const Emitter = require("events");
class ChatRoom extends Emitter {
  constructor() {
    super();
    this.users = new Set();
  }

  JoinChat(user) {
    this.users.add(user);
    this.emit("Join", user);
  }

  SendMessage(user, message) {
    if (this.users.has(user)) {
      this.emit("Message", user, message);
    } else {
      console.log(`${user} not found`);
    }
  }

  leaveChat(user) {
    if (this.users.has(user)) {
      this.users.delete(user);
      this.emit("Leave", user);
    } else {
      console.log(`${user} not found`);
    }
  }
}
module.exports = ChatRoom;
