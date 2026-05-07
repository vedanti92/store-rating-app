import express from "express";
import {
  getStores,
  addRating,
  updateRating,
} from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/stores", authMiddleware, getStores);
router.post("/ratings", authMiddleware, addRating);
router.patch("/ratings/:storeId", authMiddleware, updateRating);

export default router;
