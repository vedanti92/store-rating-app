import pool from "../config/db.js";
import bcryptjs from "bcryptjs";
import { validationResult } from "express-validator";

const dashboard = async (req, res) => {
  try {
    const [users] = await pool.query(
      "SELECT COUNT(*) AS total_users FROM users",
    );

    const [stores] = await pool.query(
      "SELECT COUNT(*) AS total_stores FROM stores",
    );

    const [ratings] = await pool.query(
      "SELECT COUNT(*) AS total_ratings FROM ratings",
    );

    return res.status(200).json({
      totalUsers: users[0].total_users,
      totalStores: stores[0].total_stores,
      totalRatings: ratings[0].total_ratings,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const addUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password, address, role } = req.body;
  if (!name || !email || !password || !address || !role) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const [existingUser] = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );

    if (existingUser.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    await pool.query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
      [name, email, hashedPassword, address, role],
    );

    return res.status(201).json({ message: "User added successfully" });
  } catch (error) {
    console.error("Error adding user:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const getUsers = async (req, res) => {
  const { name, email, address, role, sortBy, order } = req.query;

  let query = "SELECT id, name, email, address, role FROM users WHERE 1=1";

  const params = [];

  if (name) {
    query += " AND name LIKE ?";
    params.push(`%${name}%`);
  }
  if (email) {
    query += " AND email LIKE ?";
    params.push(`%${email}%`);
  }
  if (address) {
    query += " AND address LIKE ?";
    params.push(`%${address}%`);
  }
  if (role) {
    query += " AND role = ?";
    params.push(role);
  }

  const allowedFields = ["name", "email", "address", "role"];

  if (sortBy && allowedFields.includes(sortBy)) {
    query += ` ORDER BY ${sortBy} ${order === "desc" ? "DESC" : "ASC"}`;
  }

  try {
    const [users] = await pool.query(query, params);

    return res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    const [user] = await pool.query(
      "SELECT id, name, email, address, role FROM users WHERE id = ?",
      [id],
    );

    if (user.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user[0].role === "store_owner") {
      const [result] = await pool.query(
        "SELECT ROUND(AVG(ratings.rating), 1) AS average_rating FROM ratings JOIN stores ON ratings.store_id = stores.id WHERE stores.owner_id = ?",
        [id],
      );
      user[0].average_rating = result[0].average_rating;
    }

    return res.status(200).json(user[0]);
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const addStore = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, address, owner_id } = req.body;

  if (!name || !email || !address || !owner_id) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const [existingStore] = await pool.query(
      "SELECT * FROM stores WHERE email = ?",
      [email],
    );

    if (existingStore.length > 0) {
      return res.status(400).json({ message: "Store already exists" });
    }

    await pool.query(
      "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)",
      [name, email, address, owner_id],
    );

    return res.status(201).json({ message: "Store added successfully" });
  } catch (error) {
    console.error("Error adding store:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const getStores = async (req, res) => {
  const { name, email, address, sortBy, order } = req.query;

  let query =
    "SELECT stores.id, stores.name, stores.email, stores.address, ROUND(AVG(ratings.rating), 1) AS average_rating FROM stores LEFT JOIN ratings ON ratings.store_id = stores.id WHERE 1=1";

  const params = [];

  if (name) {
    query += " AND stores.name LIKE ?";
    params.push(`%${name}%`);
  }
  if (email) {
    query += " AND stores.email LIKE ?";
    params.push(`%${email}%`);
  }
  if (address) {
    query += " AND stores.address LIKE ?";
    params.push(`%${address}%`);
  }

  query += " GROUP BY stores.id";

  const allowedFields = ["name", "email", "address", "average_rating"];

  if (sortBy && allowedFields.includes(sortBy)) {
    query += ` ORDER BY ${sortBy} ${order === "desc" ? "DESC" : "ASC"}`;
  }

  try {
    const [stores] = await pool.query(query, params);

    return res.status(200).json(stores);
  } catch (error) {
    console.error("Error fetching stores:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export { dashboard, addUser, getUsers, getUserById, addStore, getStores };
