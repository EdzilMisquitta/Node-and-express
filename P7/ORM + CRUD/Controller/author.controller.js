const { eq } = require("drizzle-orm");
const authorTable = require("../Model/author.model");
const bookTable = require("../Model/book.model");
const db = require("../db/index");
const { validate: isUUID } = require("uuid");
//Get Author By ID
exports.GetAuthorByID = async (req, res) => {
  try {
    const { id } = req.params;

    const [author] = await db
      .select()
      .from(authorTable)
      .where(eq(authorTable.id, id))
      .limit(1);

    if (!author) {
      return res.status(404).json({
        success: false,
        message: "Author not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: author,
    });
  } catch (error) {
    console.error("GetAuthorByID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch author",
    });
  }
};

//Get All Author
exports.getAllAuthor = async (req, res) => {
  try {
    const authors = await db.select().from(authorTable);

    return res.status(200).json(authors);
  } catch (error) {
    console.error("getAllAuthor error:", error);

    return res.status(500).json({
      message: "Failed to fetch authors",
    });
  }
};

//Create Author
exports.CreateAuthor = async (req, res) => {
  try {
    const { firstname, lastname, email } = req.body;

    // Basic validation
    if (!firstname || !lastname || !email) {
      return res.status(400).json({
        message: "firstname, lastname and email are required",
      });
    }

    const [author] = await db
      .insert(authorTable)
      .values({ firstname, lastname, email })
      .returning({ id: authorTable.id });

    return res.status(201).json({
      message: "Author created successfully",
      id: author.id,
    });
  } catch (error) {
    console.error("CreateAuthor error:", error);

    // Unique email violation (Postgres)
    if (error.code === "23505") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      message: "Failed to create author",
    });
  }
};

//Delete Author
exports.deleteAuthorByID = async (req, res) => {
  try {
    const authorId = req.params.id;

    // 1️⃣ Check if author exists
    const [author] = await db
      .select()
      .from(authorTable)
      .where(eq(authorTable.id, authorId))
      .limit(1);

    if (!author) {
      return res.status(404).json({ message: "Author not found" });
    }

    // 2️⃣ Delete books of this author (if any)
    await db.delete(bookTable).where(eq(bookTable.authorID, authorId));

    // 3️⃣ Delete author
    const [deletedAuthor] = await db
      .delete(authorTable)
      .where(eq(authorTable.id, authorId))
      .returning({ id: authorTable.id });

    return res.status(200).json({
      message: "Author and related books deleted successfully",
      id: deletedAuthor.id,
    });
  } catch (error) {
    console.error("deleteAuthorByID error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//Update Author Detail
exports.AuthorUpdate = async (req, res) => {
  try {
    const id = req.params.id;
    const { firstname, lastname, email } = req.body;

    if (!firstname || !lastname || !email) {
      return res.status(400).json({
        message: "firstname, lastname, and email are required",
      });
    }
    const isAuthor = await db
      .select()
      .from(authorTable)
      .where(eq(authorTable.id, id));

    if (isAuthor.length === 0) {
      return res.status(404).json({ message: "Author Not Found" });
    }

    const updateData = { firstname, lastname, email };
    await db.update(authorTable).set(updateData).where(eq(authorTable.id, id));

    return res.status(200).json({ message: "Author Updated" });
  } catch (error) {
    console.error("AuthorUpdate error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
//Get All Book Of Author
exports.AuthorBooks = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(404).json({ Message: "Please Enter Author ID" });
    }
    if (!isUUID(id)) {
      return res.status(404).json({ message: "Invalid Author ID" });
    }

    const isAuthor = await db
      .select()
      .from(authorTable)
      .where(eq(authorTable.id, id));
    console.log(isAuthor);

    if (isAuthor.length === 0) {
      return res.status(404).json({ Message: "Please Enter valid Author ID" });
    }
    const BookOfAuthor = await db
      .select()
      .from(bookTable)
      .where(eq(bookTable.authorID, id));
    return res.status(200).json(BookOfAuthor);
  } catch (error) {
    console.error("deleteAuthorByID error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
