const Chat = require("./ChatFunction");

const ChatRoom1 = new Chat();

ChatRoom1.on("Join", (user) => {
  console.log(`${user} has Joined the chat`);
});
ChatRoom1.on("Message", (user, message) => {
  console.log(`${user}:${message}`);
});
ChatRoom1.on("Leave", (user) => {
  console.log(`${user} has left the chat`);
});
ChatRoom1.JoinChat("Raj");
ChatRoom1.JoinChat("Sham");
ChatRoom1.SendMessage("Raj", "Hi Sham");
ChatRoom1.SendMessage("Sham", "Hi Raj");
ChatRoom1.leaveChat("Raj");
ChatRoom1.SendMessage("Raj", "Hi Sham");
ChatRoom1.leaveChat("Sham");
ChatRoom1.leaveChat("Raj");
