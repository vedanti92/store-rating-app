import express from "express";

const router = express.Router();

const dashboard = (req, res) => res.json({ message: "dashboard" });
const users = (req, res) => res.json({ message: "users" });
const stores = (req, res) => res.json({ message: "stores" });

router.get("/dashboard", dashboard);
router.post("/users", users);
router.get("/users", users);
router.get("/users/:id", users);
router.post("/stores", stores);
router.get("/stores", stores);

export default router;
