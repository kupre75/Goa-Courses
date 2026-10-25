import express from "express";
import userRouter from "./user.route.js";

const port = 3000;
const app = express();

app.use(express.json());

app.use(userRouter);

app.listen(port, () => {
  console.log(`Server is Started at port: ${port}`);
});