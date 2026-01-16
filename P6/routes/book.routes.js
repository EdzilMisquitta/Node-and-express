const express = require("express");
let { BOOKS } = require("../Model/db/book");
const { loggermiddlerwear } = require("../middlewares/logger");
const router = express.Router();
const {
  getAllBook,
  getBookById,
  createBook,
  deleteBookById,
  updateBook,
} = require("../Controller/book.controller");
//GET ALL BOOK
router.get("/", loggermiddlerwear, getAllBook);

//GET BOOK BY ID
router.get("/:id", loggermiddlerwear, getBookById);

//CREATE
router.post("/", loggermiddlerwear, createBook);

//DELETE
router.delete("/:id", loggermiddlerwear, deleteBookById);

//UPDATE
router.put("/", loggermiddlerwear, updateBook);

module.exports = router;
