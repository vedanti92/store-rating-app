import pool from "../config/db.js";

const dashboard = async (req, res) => {
  const ownerId = req.user.id;
  try {
    const [avgResult] = await pool.query(
      "SELECT AVG(rating) AS average_rating FROM ratings JOIN stores ON ratings.store_id = stores.id WHERE stores.owner_id = ?",
      [ownerId],
    );

    const [raters] = await pool.query(
      "SELECT users.id, users.name, users.email, ratings.rating FROM ratings JOIN stores ON ratings.store_id = stores.id JOIN users ON users.id = ratings.user_id WHERE stores.owner_id = ?",
      [ownerId],
    );

    return res.status(200).json({
      averageRating: avgResult[0].average_rating || 0,
      raters: raters,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export { dashboard };
