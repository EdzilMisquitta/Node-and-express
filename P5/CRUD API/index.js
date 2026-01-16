const express = require("express");
const fs = require("fs");
const app = express();
const port = 8000;
let books = [
  { id: 1, title: "Book One", author: "Author One" },
  { id: 2, title: "Book Two", author: "Author Two" },
];

app.use(express.json());
app.use((req, res, next) => {
  const log = `\n[${Date.now()}] the Method: ${req.method} and url: ${
    req.url
  } $`;
  fs.appendFileSync("log.txt", log, "utf-8");
  next();
});

app.get("/books", (req, res) => {
  res.status(200);
  return res.json(books);
});

app.get("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const flag = isNaN(id);
  if (flag) {
    res.status(404);
    return res.json("Not a number enter a valid number");
  }
  const book = books.find((item) => item.id === id);
  if (!book) {
    res.status(404);
    return res.json(`Book with id ${id} not found`);
  }
  res.json(book);
});

app.post("/books", (req, res) => {
  const id = books.length + 1;
  const { title, author } = req.body;
  if (!title || title == "") {
    res.status(400);
    return res.json({ Message: "Book Title missing" });
  }
  if (!author || author == "") {
    res.status(400);
    return res.json({ Message: "Book Author missing" });
  }
  const data = { id: id, title, author };
  books.push(data);
  res.status(201);
  return res.json({ Message: "Book Created" });
});

app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const IsinBook = books.find((item) => item.id == id);
  if (!IsinBook) {
    res.status(404);
    return res.json("Book not found");
  } else {
    books = books.filter((item) => item.id != id);
    res.status(200);
    return res.json({ Message: "Book Deleted" });
  }
});
app.put("/books", (req, res) => {
  const { title, author } = req.body;
  const { id } = req.body;
  const isin = books.find((item) => item.id == id);
  if (isin) {
    books[id - 1] = { id, title, author };
    res.status(200);
    return res.json("Book updated");
  } else {
    res.status(404);
    return res.json("Book not found");
  }
});
app.listen(port, () => console.log(`The server is running on port ${port}`));
