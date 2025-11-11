const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// Get all sevaks
router.get("/list", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        sevak_id, 
        ytk_id, 
        first_name, 
        middle_name, 
        last_name,
        CONCAT(first_name, ' ', middle_name, ' ', last_name) as full_name
      FROM sevak_master 
      WHERE is_deleted = 'N' 
      ORDER BY first_name ASC
    `);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching sevaks:", err);
    res.status(500).json({ message: "Error fetching sevaks" });
  }
});

module.exports = router;