import express from "express";

const router = express.Router();

const register = (req, res) => res.json({ message: "register" });
const login = (req, res) => res.json({ message: "login" });
const changePassword = (req, res) => res.json({ message: "change password" });

router.post("/register", register);
router.post("/login", login);
router.patch("/change-password", changePassword);

export default router;
