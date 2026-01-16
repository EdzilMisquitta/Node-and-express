const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.writeHead(200);
  return res.end("Home Page");
});

app.post("/tweets", (req, res) => {
  res.writeHead(200);
  return res.end("Tweet created");
});
app.listen(8000);
