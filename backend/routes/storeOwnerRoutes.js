import express from "express";

const router = express.Router();

const dashboard = (req, res) => res.json({ message: "dashboard" });

router.get("/dashboard", dashboard);

export default router;
