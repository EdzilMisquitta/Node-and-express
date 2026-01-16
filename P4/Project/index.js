const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  let method = req.method;
  let url = req.url;

  let log = `\n [${Date.now()}] Method ${method} URL ${url}`;
  fs.appendFileSync("log.txt", log, "utf-8");

  switch (method) {
    case "GET": {
      switch (url) {
        case "/":
          res.writeHead(200);
          return res.end("Send simple hello from server message.");

        case "/contact-us":
          res.writeHead(200);
          return res.end("Send your email and contact number to the user.");

        case "/tweet":
          res.writeHead(200);
          return res.end("Send all the tweets from fake DB to the user.");

        default:
          res.writeHead(404);
          return res.end("Not Found");
      }
    }
    case "POST": {
      switch (url) {
        case "/tweet":
          res.writeHead(200);
          return res.end(
            "Do a fake DB operation and send the ack that it is done."
          );

        default:
          res.writeHead(404);
          return res.end("Not Found");
      }
    }
    default:
      res.writeHead(404);
      return res.end("Not Found");
  }
});
server.listen(8000);
