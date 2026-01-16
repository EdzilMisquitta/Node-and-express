const express = require("express");
const { loggermiddlerwear } = require("../middlewares/logger");
const router = express.Router();
const {
  getAllAuthor,
  GetAuthorByID,
  CreateAuthor,
  deleteAuthorByID,
  AuthorBooks,
  AuthorUpdate,
} = require("../Controller/author.controller");

//localhost:8000/author/
router.get("/", loggermiddlerwear, getAllAuthor);
router.get("/:id", loggermiddlerwear, GetAuthorByID);
router.get("/books/:id", loggermiddlerwear, AuthorBooks);
router.post("/", loggermiddlerwear, CreateAuthor);
router.delete("/:id", loggermiddlerwear, deleteAuthorByID);
router.put("/update/:id", loggermiddlerwear, AuthorUpdate);
module.exports = router;
