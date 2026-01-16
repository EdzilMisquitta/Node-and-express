const { varchar, uuid, text, pgTable } = require("drizzle-orm/pg-core");
const { sql } = require("drizzle-orm");
const authorTable = require("./author.model");
const { index } = require("drizzle-orm/pg-core");

const bookTable = pgTable(
  "books",
  {
    id: uuid().defaultRandom().primaryKey(),
    title: varchar({ length: 255 }).notNull(),
    description: text(),
    authorID: uuid()
      .references(() => authorTable.id)
      .notNull(),
  },
  (table) => ({
    SearchIndexTitle: index("title_search_index").using(
      "gin",
      sql`to_tsvector('english', ${table.title})`
    ),
  })
);
module.exports = bookTable;
