require("dotenv/config");
const express = require("express");
const bookRouter = require("./routes/book.routes");
const authorRouter = require("./routes/author.routes");
const app = express();
const port = 8000;

app.use(express.json());
app.use("/books", bookRouter);
app.use("/author", authorRouter);
app.listen(port, () => console.log("The server has started"));
