const BOOKS = require("../Model/db/book");
exports.getAllBook = (req, res) => {
  res.status(200);
  return res.json(BOOKS);
};
exports.getBookById = (req, res) => {
  const id = parseInt(req.params.id);
  const isInvalid = isNaN(id);
  const book = BOOKS.find((item) => item.id === id);

  if (!book) {
    res.status(404).json({ Message: "Book Not Found" });
  } else if (isInvalid) {
    res.status(400).json({ Message: "Enter a valid Book ID" });
  }
};

exports.createBook = (req, res) => {
  const { title, author } = req.body;
  const id = BOOKS.length + 1;
  const NewBook = { id: id, title, author };
  if (title == "" || !title) {
    return res.status(400).json({ Message: "Title is missing or invalid" });
  } else if (author == "" || !author) {
    return res.status(400).json({ Message: "author is missing or invalid" });
  } else {
    BOOKS.push(NewBook);
    return res.status(201).json({ Message: "Book Created" });
  }
};

exports.deleteBookById = (req, res) => {
  const id = parseInt(req.params.id);
  const isInvalid = isNaN(id);
  if (isInvalid) {
    return res.status(400).json({ Message: "Enter a Valid Book ID" });
  }
  const isinBooks = BOOKS.find((item) => item.id === id);
  if (isinBooks) {
    BOOKS = BOOKS.filter((item) => item.id != id);
    res.status(200).json({ Message: "Book Deleted" });
  } else {
    res.status(404).json({ Message: "Book not Found" });
  }
};

exports.updateBook = (req, res) => {
  const { id, title, author } = req.body;
  const isInvalid = isNaN(id);
  if (isInvalid) {
    return res.status(400).json({ Message: "Enter a valid Book Id" });
  }
  const isinBook = BOOKS.find((item) => item.id == id);

  if (isinBook) {
    BOOKS[id - 1] = { id, title, author };
    return res.status(200).json({ Message: "Book Updated" });
  } else {
    return res.status(404).json({ Message: "Book Not Found" });
  }
};
