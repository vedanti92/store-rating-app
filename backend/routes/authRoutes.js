import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  register,
  login,
  changePassword,
} from "../controllers/authController.js";
import { body } from "express-validator";

const router = express.Router();

router.post(
  "/register",
  [
    body("name").notEmpty().isLength({ min: 20, max: 60 }),
    body("email").isEmail().normalizeEmail(),
    body("password")
      .isLength({ min: 8, max: 16 })
      .matches(/[A-Z]/)
      .matches(/[!@#$%^&*]/),
    body("address").notEmpty().isLength({ max: 400 }),
  ],
  register,
);

router.post(
  "/login",
  [body("email").isEmail().normalizeEmail(), body("password").notEmpty()],
  login,
);
router.patch(
  "/change-password",
  [
    body("oldPassword").notEmpty(),
    body("newPassword")
      .isLength({ min: 8, max: 16 })
      .matches(/[A-Z]/)
      .matches(/[!@#$%^&*]/),
  ],
  authMiddleware,
  changePassword,
);

export default router;
