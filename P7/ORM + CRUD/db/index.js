// const { drizzle } = require("drizzle-orm/node-postgres");
// const db = drizzle(process.env.DATABASE_URL);
// module.exports = db;
const { Pool } = require("pg");
const { drizzle } = require("drizzle-orm/node-postgres");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

module.exports = db;
