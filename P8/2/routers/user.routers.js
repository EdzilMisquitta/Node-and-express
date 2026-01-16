import express from "express";
import db from "../src/db/index.js";
import { usersTable, userSessions } from "../src/db/schema.js";
import { eq } from "drizzle-orm";
import { randomBytes } from "node:crypto";
import { createHmac } from "node:crypto";
import jwt from "jsonwebtoken";
import { ensureAuthenticated } from "../middlewares/auth.middleware.js";
const router = express.Router();

//Update Name
router.patch("/", ensureAuthenticated, async (req, res) => {
  const user = req.user;
  const name = req.body.name;
  const response = await db
    .update(usersTable)
    .set({ name })
    .where(eq(usersTable.id, user.userId));

  return res.status(201).json({ Message: response });
});

// Get user
router.get("/", ensureAuthenticated, async (req, res) => {
  const user = req.user;
  return res.status(200).json({ User_Details: user });
});

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const [IsEmail] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));
  if (IsEmail) {
    return res
      .status(400)
      .json({ Message: `user with this email ${email} all ready exist` });
  }
  const salt = randomBytes(256).toString("hex");
  const hashPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  const [result] = await db
    .insert(usersTable)
    .values({ name, email, password: hashPassword, salt })
    .returning({ id: usersTable.id });
  console.log(result);
  return res.status(201).json({ status: "success", UserId: result.id });
});

//login
router.post("/login", async (req, res) => {
  const Email = req.body.email;
  const Password = req.body.password;
  const [IsEmail] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, Email));
  if (!IsEmail) {
    return res.status(404).json({ Message: "The invalid email" });
  }
  const { password, salt, id, email, name, role } = IsEmail;
  const checkhash = createHmac("sha256", salt).update(Password).digest("hex");
  if (checkhash == password) {
    // const [sessionid] = await db
    //   .insert(userSessions)
    //   .values({ userid: id })
    //   .returning({ id: userSessions.id });

    const payload = {
      id: id,
      email: email,
      name: name,
      role: role,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1m",
    });
    return res.status(200).json({
      Status: "success",
      // sessionID: sessionid.id,
      token,
    });
  } else {
    return res.status(404).json({ Message: "The invalid password" });
  }
});

export default router;
