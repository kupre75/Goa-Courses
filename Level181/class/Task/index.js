import express from "express";
import mainRouter from "./router/route.js";
import { config } from "dotenv";
import { connectDB } from "./db/connect.db.js";
import mongoose from "mongoose";
import { User } from "./model/users.model.js";
import { Theater } from "./model/theaters.model.js";
import { Comment } from "./model/comments.models.js";



const port = 3000;
config();
const app = express();

app.use(express.json());
app.use("/api", mainRouter);

app.get("/", async (rep,res) => {
  const user_data = await User.find();
  const theater_data = await Theater.find();
  const Comment_data = await Comment.find();
  res.status(200).json(Comment_data);

  console.log(User.find());
});

app.listen(port, () => {
  connectDB();
  console.log(`server is started at port:${port}`);
});

// console.log(`server is started at port:${port}`);
