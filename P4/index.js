const http = require("http");
const server = http.createServer((req, res) => {
  switch (req.url) {
    case "/":
      return res.end("Your at the home page");
    case "/about":
      return res.end("The information about use");
    case "/contact-us":
      return res.end("you can contact us 24x7");
    default:
      return res.end("User not found");
  }
});
server.listen(8000, () => {
  console.log("Server Started");
});
