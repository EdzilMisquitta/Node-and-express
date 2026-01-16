require("dotenv/config");
const express = require("express");
const bookRouter = require("./routes/book.routes");
const app = express();
const port = 8000;
app.use(express.json());
app.use("/books", bookRouter);
app.listen(port, () => console.log("The server has started"));
