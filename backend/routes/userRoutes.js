import express from "express";

const router = express.Router();

const stores = (req, res) => res.json({ message: "stores" });
const ratings = (req, res) => res.json({ message: "ratings" });

router.get("/stores", stores);
router.post("/ratings", ratings);
router.patch("/ratings/:storeId", ratings);

export default router;
