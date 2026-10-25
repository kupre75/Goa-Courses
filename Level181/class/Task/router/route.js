import { Router } from "express";
import userRoute from "./user.route.js";

const router = Router();

// USERS
router.use("/user", userRoute);

export default router;
