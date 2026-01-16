import express from "express";
import { json } from "node:stream/consumers";
const app = express();
const port = 8000;
app.use(express.json());

const DIARY = {};
const EMAIL = new set();
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;
  if (!(email in EMAIL)) {
    console.log("The email is already taken");
  }
  const token = Date.now();
  DIARY[token] = { name, email, password };
  EMAIL.add(email);
  res.status(201).json({ status: "success", Token: token });
});

app.post("/me", (req, res) => {
  if (!token) {
    return res.status(400).json({ Message: "Token Missing" });
  }
  const { token } = req.body;
  if (!(token in DIARY)) {
    return res.status(400).json({ Message: "Invalid Token" });
  }
  res.status(200).json({ User_Details: DIARY[token] });
});
app.listen(port, () => console.log("Server Started"));
