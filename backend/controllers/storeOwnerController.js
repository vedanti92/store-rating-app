import pool from "../config/db.js";

const dashboard = async (req, res) => {
  const ownerId = req.user.id;
  try {
    const [store] = await pool.query(
      "SELECT id, name FROM stores WHERE owner_id = ?",
      [ownerId],
    );

    const [avgResult] = await pool.query(
      "SELECT AVG(rating) AS averageRating FROM ratings JOIN stores ON ratings.store_id = stores.id WHERE stores.owner_id = ?",
      [ownerId],
    );

    const [raters] = await pool.query(
      "SELECT users.id, users.name, users.email, ratings.rating FROM ratings JOIN stores ON ratings.store_id = stores.id JOIN users ON users.id = ratings.user_id WHERE stores.owner_id = ?",
      [ownerId],
    );

    return res.status(200).json({
      storeName: store[0]?.name,
      averageRating: avgResult[0].averageRating || 0,
      raters: raters,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export { dashboard };
