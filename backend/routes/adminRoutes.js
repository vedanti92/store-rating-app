import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  dashboard,
  addUser,
  getUsers,
  getUserById,
  addStore,
  getStores,
} from "../controllers/adminController.js";
import { body } from "express-validator";

const router = express.Router();

router.get("/dashboard", authMiddleware, roleMiddleware("admin"), dashboard);
router.post(
  "/users",
  [
    body("name").notEmpty().isLength({ min: 20, max: 60 }),
    body("email").isEmail().normalizeEmail(),
    body("password")
      .isLength({ min: 8, max: 16 })
      .matches(/[A-Z]/)
      .matches(/[!@#$%^&*]/),
    body("address").isLength({ max: 400 }),
    body("role").notEmpty(),
  ],
  authMiddleware,
  roleMiddleware("admin"),
  addUser,
);
router.get("/users", authMiddleware, roleMiddleware("admin"), getUsers);
router.get("/users/:id", authMiddleware, roleMiddleware("admin"), getUserById);
router.post(
  "/stores",
  [
    body("name").notEmpty().isLength({ min: 20, max: 60 }),
    body("email").isEmail().normalizeEmail(),
    body("address").notEmpty().isLength({ max: 400 }),
    body("owner_id").notEmpty().isInt(),
  ],
  authMiddleware,
  roleMiddleware("admin"),
  addStore,
);
router.get("/stores", authMiddleware, roleMiddleware("admin"), getStores);

export default router;
