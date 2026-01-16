const { defineConfig } = require("drizzle-kit");
const dotenv = require("dotenv");
dotenv.config();
const config = defineConfig({
  dialect: "postgresql",
  out: "./drizzle",
  schema: "./Model/index.js",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
module.exports = config;
