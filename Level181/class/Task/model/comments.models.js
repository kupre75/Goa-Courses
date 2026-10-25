import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  name: String,
  email: String,
  movie_id: mongoose.Types.ObjectId,
  text: String,
  date: Date
});
export const Comment = mongoose.model("comments", commentSchema);