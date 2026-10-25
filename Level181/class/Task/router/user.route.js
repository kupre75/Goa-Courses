import { Router } from "express";
import {
  deleteUser,
  getUser,
  postUser,
  putUser,
} from "../controller/user.controller.js";

const router = Router();

// /api/user
router.get("/", getUser);

router.post("/", postUser);

router.put("/*id", putUser);

router.delete("/*id", deleteUser);

export default router;
