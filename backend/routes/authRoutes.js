import express from "express";
import authMiddleware from "../middleware/authMiddleware";
import { register, login, changePassword } from "../controllers/authController";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.patch("/change-password", authMiddleware, changePassword);

export default router;
