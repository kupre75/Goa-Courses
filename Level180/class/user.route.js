import { Router } from "express";
import {
  getUser,
  postUser,
  putUser,
  deleteUser
} from "./user.controler.js";

const router = Router();

router.get("/admin", getUser);
router.post("/admin", postUser);
router.put("/admin/:id", putUser);
router.delete("/admin/:id", deleteUser);

export default router;