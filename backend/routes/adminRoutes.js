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

const router = express.Router();

router.get("/dashboard", authMiddleware, roleMiddleware("admin"), dashboard);
router.post("/users", authMiddleware, roleMiddleware("admin"), addUser);
router.get("/users", authMiddleware, roleMiddleware("admin"), getUsers);
router.get("/users/:id", authMiddleware, roleMiddleware("admin"), getUserById);
router.post("/stores", authMiddleware, roleMiddleware("admin"), addStore);
router.get("/stores", authMiddleware, roleMiddleware("admin"), getStores);

export default router;
