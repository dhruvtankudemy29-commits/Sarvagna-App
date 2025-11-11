const pool = require("../config/db");

class Country {
  // Create
  static async add(country_name, country_code, currency_code, dialing_code, created_id) {
    const [result] = await pool.execute(
      `INSERT INTO country_master (
         country_name, 
         country_code, 
         currency_code, 
         dialing_code, 
         created_id, 
         created_at
       ) VALUES (?, ?, ?, ?, ?, NOW())`,
      [country_name, country_code, currency_code, dialing_code, created_id]
    );
    return result.insertId;
  }

  // Read all
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT 
        country_id,
        country_name,
        country_code,
        currency_code,
        dialing_code,
        created_at,
        updated_at
      FROM country_master 
      WHERE is_deleted = 'N'
      ORDER BY country_name ASC
    `);
    return rows;
  }

  // Read by ID
  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT 
        country_id,
        country_name,
        country_code,
        currency_code,
        dialing_code,
        created_at,
        updated_at
       FROM country_master 
       WHERE country_id = ? AND is_deleted = 'N'`,
      [id]
    );
    return rows[0];
  }

  // Update
  static async updateCountry(id, country_name, country_code, currency_code, dialing_code, updated_id) {
    const [result] = await pool.execute(
      `UPDATE country_master 
       SET country_name = ?, 
           country_code = ?, 
           currency_code = ?, 
           dialing_code = ?, 
           updated_id = ?, 
           updated_at = NOW() 
       WHERE country_id = ? 
       AND is_deleted = 'N'`,
      [country_name, country_code, currency_code, dialing_code, updated_id, id]
    );
    return result;
  }

  // Soft delete
  static async deleteCountry(country_id, deleted_id) {
    const [result] = await pool.execute(
      `UPDATE country_master 
       SET is_deleted = 'Y', 
           deleted_at = NOW(), 
           deleted_id = ? 
       WHERE country_id = ? 
       AND is_deleted = 'N'`, 
      [deleted_id, country_id]
    );
    return result;
  }
}

module.exports = Country;