import pool from "../config/db.js";

const getStores = async (req, res) => {
  const { name, address, sortBy, order } = req.query;
  const userId = req.user.id;

  let query =
    "SELECT stores.id, stores.name, stores.address, ROUND(AVG(ratings.rating), 1) AS average_rating, MAX(CASE WHEN ratings.user_id = ? THEN ratings.rating END) AS user_rating FROM stores LEFT JOIN ratings ON ratings.store_id = stores.id WHERE 1=1";

  const params = [userId];

  if (name) {
    query += " AND stores.name LIKE ?";
    params.push(`%${name}%`);
  }
  if (address) {
    query += " AND stores.address LIKE ?";
    params.push(`%${address}%`);
  }

  query += " GROUP BY stores.id";

  const allowedFields = ["name", "address", "average_rating"];

  if (sortBy && allowedFields.includes(sortBy)) {
    query += ` ORDER BY ${sortBy} ${order === "desc" ? "DESC" : "ASC"}`;
  }

  try {
    const [stores] = await pool.query(query, params);

    res.json(stores);
  } catch (error) {
    console.error("Error fetching stores:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const addRating = async (req, res) => {
  const { storeId, rating } = req.body;
  const userId = req.user.id;
  try {
    if (!rating || rating < 1 || rating > 5) {
      return res
        .status(400)
        .json({ message: "Rating must be between 1 and 5" });
    }

    const [existingRating] = await pool.query(
      "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?",
      [userId, storeId],
    );

    if (existingRating.length > 0) {
      await pool.query(
        "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?",
        [rating, userId, storeId],
      );

      return res.json({ message: "Rating updated successfully" });
    }

    await pool.query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
      [userId, storeId, rating],
    );

    res.json({ message: "Rating added successfully" });
  } catch (error) {
    console.error("Error adding rating:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateRating = async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;
  try {
    if (!rating || rating < 1 || rating > 5) {
      return res
        .status(400)
        .json({ message: "Rating must be between 1 and 5" });
    }

    await pool.query(
      "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?",
      [rating, userId, storeId],
    );

    res.json({ message: "Rating updated successfully" });
  } catch (error) {
    console.error("Error updating rating:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export { getStores, addRating, updateRating };
