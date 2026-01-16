const { pgTable, varchar, uuid } = require("drizzle-orm/pg-core");
const authorTable = pgTable("authors", {
  id: uuid().defaultRandom().primaryKey(),
  firstname: varchar({ length: 255 }).notNull(),
  lastname: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 80 }).notNull().unique(),
});
module.exports = authorTable;
