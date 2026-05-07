import express from "express";
import {
  getStores,
  addRating,
  updateRating,
} from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/stores", authMiddleware, roleMiddleware("user"), getStores);
router.post("/ratings", authMiddleware, roleMiddleware("user"), addRating);
router.patch(
  "/ratings/:storeId",
  authMiddleware,
  roleMiddleware("user"),
  updateRating,
);

export default router;
