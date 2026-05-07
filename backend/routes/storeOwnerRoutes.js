import express from "express";
import { dashboard } from "../controllers/storeOwnerController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("store_owner"),
  dashboard,
);

export default router;
