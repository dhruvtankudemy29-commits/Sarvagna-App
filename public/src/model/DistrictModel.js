const pool = require("../config/db");

class District {
  // Create
  static async addDistrict(district_name, created_id, country_id, state_id) {
    const [result] = await pool.execute(
      `INSERT INTO district_master (country_id, state_id, district_name, created_id, created_at) 
       VALUES (?, ?, ?, ?, NOW())`,
      [country_id, state_id, district_name, created_id]
    );
    return result.insertId;
  }

  // Read all - Fixed the query to join properly
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT 
        district_master.district_id,
        district_master.district_name,
        district_master.country_id,
        district_master.state_id,
        country_master.country_name,
        state_master.state_name
      FROM district_master
      LEFT JOIN country_master ON country_master.country_id = district_master.country_id
      LEFT JOIN state_master ON state_master.state_id = district_master.state_id
      WHERE district_master.is_deleted = 'N'
      ORDER BY district_master.district_name ASC
    `);
    return rows;
  }

  // Read by ID - Fixed column name typo
  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT 
        district_master.district_id,
        district_master.district_name,
        district_master.country_id,
        district_master.state_id,
        country_master.country_name,
        state_master.state_name,
        district_master.created_at,
        district_master.updated_at
      FROM district_master
      LEFT JOIN country_master ON country_master.country_id = district_master.country_id
      LEFT JOIN state_master ON state_master.state_id = district_master.state_id
      WHERE district_master.district_id = ? AND district_master.is_deleted = 'N'`,
      [id]
    );
    return rows[0] || null;
  }

  // Update
  static async updateDistrict(id, state_id, district_name, country_id, updated_id) {
    const [result] = await pool.execute(
      `UPDATE district_master 
       SET state_id = ?, 
           district_name = ?, 
           country_id = ?, 
           updated_id = ?, 
           updated_at = NOW() 
       WHERE district_id = ? AND is_deleted = 'N'`,
      [state_id, district_name, country_id, updated_id, id]
    );
    return result;
  }

  // Soft delete
  static async deleteDistrict(district_id, deleted_id) {
    const [result] = await pool.execute(
      `UPDATE district_master
       SET is_deleted = 'Y',
           deleted_at = NOW(),
           deleted_id = ?
       WHERE district_id = ? AND is_deleted = 'N'`,
      [deleted_id, district_id]
    );
    return result;
  }
}

module.exports = District;