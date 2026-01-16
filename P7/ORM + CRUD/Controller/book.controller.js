const { table } = require("node:console");
const bookTable = require("../Model/book.model");
const db = require("../db/index");
const { eq, ilike, sql } = require("drizzle-orm");

//get all books
exports.getAllBook = async (req, res) => {
  const search = req.query.search;

  if (search) {
    const BOOKS = await db
      .select()
      .from(bookTable)
      .where(
        sql`to_tsvector('english', ${bookTable.title}) @@ to_tsquery('english', ${search})`
      );
    res.status(200);
    return res.json(BOOKS);
  }
  const BOOKS = await db.select().from(bookTable);
  res.status(200);
  return res.json(BOOKS);
};

//get book by id
exports.getBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const [book] = await db
      .select()
      .from(bookTable)
      .where(eq(bookTable.id, id))
      .limit(1);

    if (!book) {
      return res.status(404).json({ message: "Book Not Found" });
    }

    return res.status(200).json(book);
  } catch (error) {
    console.error("getBookById error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//create a book
exports.createBook = async (req, res) => {
  const { title, authorID, description } = req.body;
  if (title == "" || !title) {
    return res.status(400).json({ Message: "Title is missing or invalid" });
  } else if (description == "" || !description) {
    return res
      .status(400)
      .json({ Message: "description is missing or invalid" });
  } else if (authorID == "" || !authorID) {
    return res.status(400).json({ Message: "author is missing or invalid" });
  } else {
    const [result] = await db
      .insert(bookTable)
      .values({
        title,
        authorID,
        description,
      })
      .returning({
        id: bookTable.id,
      });
    return res.status(201).json({ Message: "Book Created", id: result.id });
  }
};

//delete book by id
exports.deleteBookById = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await db
      .delete(bookTable)
      .where(eq(bookTable.id, id))
      .returning({ id: bookTable.id });

    if (result.length === 0) {
      return res.status(404).json({ message: "Book Not Found" });
    }

    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    console.error("deleteBookById error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//update by id
// exports.updateBook = async (req, res) => {
//   const { id, title, authorID, description } = req.body;
//   const [updated] = await db
//     .update(bookTable)
//     .set({ title, authorID, description })
//     .where(eq(bookTable.id, id))
//     .returning();

//   if (updated.length === 0) {
//     return res.status(404).json({ message: "Book Not Found" });
//   }

//   return res.status(200).json({
//     message: "Book Updated",
//     book: updated,
//   });
// };

exports.updateBook = async (req, res) => {
  try {
    const { id, title, authorID, description } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Book ID is required" });
    }

    // Only update fields that are provided
    const updateData = {};
    if (title) updateData.title = title;
    if (authorID) updateData.authorID = authorID;
    if (description) updateData.description = description;

    const updatedRows = await db
      .update(bookTable)
      .set(updateData)
      .where(eq(bookTable.id, id))
      .returning();

    if (updatedRows.length === 0) {
      return res.status(404).json({ message: "Book Not Found" });
    }

    return res.status(200).json({
      message: "Book Updated",
      book: updatedRows[0],
    });
  } catch (error) {
    console.error("updateBook error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
