import express from "express";
import db from "../src/db/index.js";
import { usersTable } from "../src/db/schema.js";
import {
  ensureAuthenticated,
  restrictRole,
} from "../middlewares/auth.middleware.js";
const router = express.Router();

const adminRestrictMidlleware = restrictRole("ADMIN");
router.get(
  "/users",
  ensureAuthenticated,
  adminRestrictMidlleware,
  async (req, res) => {
    const alluser = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
      })
      .from(usersTable);
    res.status(200).json({ All_Users: alluser });
  }
);
export default router;
