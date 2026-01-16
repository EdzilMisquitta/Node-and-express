import express from "express";
import { authmiddleware } from "../2/middlewares/auth.middleware.js";
import userRouter from "../2/routers/user.routers.js";
import adminRouter from "../2/routers/admin.routes.js";

import jwt from "jsonwebtoken";
import db from "./src/db/index.js";
import { usersTable, userSessions } from "../2/src/db/schema.js";
import { eq } from "drizzle-orm";
const app = express();
const port = process.env.port ?? 8000;

// app.get((req, res) => res.status(200).json({ message: "Server started" }));
// app.use(async function (req, res, next) {
//   // const sessionID = req.headers["session-id"];
//   // if (!sessionID) {
//   //   return next();
//   // }
//   // const [data] = await db
//   //   .select({
//   //     userId: usersTable.id,
//   //     sessionId: userSessions.id,
//   //     email: usersTable.email,
//   //     name: usersTable.name,
//   //   })
//   //   .from(usersTable)
//   //   .rightJoin(userSessions, eq(usersTable.id, userSessions.userid))
//   //   .where(eq(userSessions.id, sessionID));
//   // if (!data) {
//   //   return next();
//   // }
//   // req.user = data;
//   // next();
// });
app.use(express.json());
app.use(authmiddleware);
app.use("/admin", adminRouter);
app.use("/user", userRouter);

app.listen(port, () => console.log("Server Started"));
