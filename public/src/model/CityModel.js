const pool = require("../config/db");

class City {
  // ➕ Add new city
  static async addCity(country_id, state_id, district_id, taluka_id, city_name, pincode, created_id) {
    const [result] = await pool.execute(
      `INSERT INTO city_master 
        (country_id, state_id, district_id, taluka_id, city_name, pincode, created_id, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [country_id, state_id, district_id, taluka_id, city_name, pincode, created_id]
    );
    return result.insertId;
  }

  // 📋 Get all cities
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT 
        c.city_id,
        c.city_name,
        c.pincode,
        t.taluka_name,
        d.district_name,
        s.state_name,
        co.country_name
      FROM city_master AS c
      LEFT JOIN taluka_master AS t ON t.taluka_id = c.taluka_id
      LEFT JOIN district_master AS d ON d.district_id = c.district_id
      LEFT JOIN state_master AS s ON s.state_id = c.state_id
      LEFT JOIN country_master AS co ON co.country_id = c.country_id
      WHERE c.is_deleted = 'N'
      ORDER BY c.city_name ASC
    `);
    return rows;
  }

  // 🔍 Get city by ID
  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT 
        c.city_id,
        c.city_name,
        c.pincode,
        t.taluka_name,
        d.district_name,
        s.state_name,
        co.country_name,
        c.created_at,
        c.updated_at
      FROM city_master AS c
      LEFT JOIN taluka_master AS t ON t.taluka_id = c.taluka_id
      LEFT JOIN district_master AS d ON d.district_id = c.district_id
      LEFT JOIN state_master AS s ON s.state_id = c.state_id
      LEFT JOIN country_master AS co ON co.country_id = c.country_id
      WHERE c.city_id = ? AND c.is_deleted = 'N'`,
      [id]
    );
    return rows[0] || null;
  }

  // ✏️ Update city
  static async updateCity(id, country_id, state_id, district_id, taluka_id, city_name, pincode, updated_id) {
    const [result] = await pool.execute(
      `UPDATE city_master 
       SET country_id = ?, 
           state_id = ?, 
           district_id = ?, 
           taluka_id = ?, 
           city_name = ?, 
           pincode = ?, 
           updated_id = ?, 
           updated_at = NOW() 
       WHERE city_id = ? AND is_deleted = 'N'`,
      [country_id, state_id, district_id, taluka_id, city_name, pincode, updated_id, id]
    );
    return result;
  }

  // 🗑️ Soft delete city
  static async deleteCity(city_id, deleted_id) {
    const [result] = await pool.execute(
      `UPDATE city_master 
       SET is_deleted = 'Y', 
           deleted_at = NOW(), 
           deleted_id = ? 
       WHERE city_id = ? AND is_deleted = 'N'`,
      [deleted_id, city_id]
    );
    return result;
  }
}

module.exports = City;
