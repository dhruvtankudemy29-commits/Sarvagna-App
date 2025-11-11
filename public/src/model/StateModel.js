const pool = require("../config/db");

class State {
  // Create
  static async addState(state_name, created_id, country_id) {
    const [result] = await pool.execute(
      `INSERT INTO state_master (country_id, state_name, created_id, created_at) 
       VALUES (?, ?, ?, NOW())`,
      [country_id, state_name, created_id]
    );
    return result.insertId;
  }

  // Read all - matching the database schema and view structure
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT 
        state_master.state_id,
        state_master.state_name,
        state_master.country_id,
        country_master.country_name
      FROM state_master
      LEFT JOIN country_master ON country_master.country_id = state_master.country_id
      WHERE state_master.is_deleted = 'N'
      ORDER BY state_master.state_name ASC
    `);
    return rows;
  }

  // Read by ID
  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT 
        state_master.state_id,
        state_master.state_name,
        state_master.country_id,
        country_master.country_name,
        state_master.created_at,
        state_master.updated_at
      FROM state_master
      LEFT JOIN country_master ON country_master.country_id = state_master.country_id
      WHERE state_master.state_id = ? AND state_master.is_deleted = 'N'`,
      [id]
    );
    return rows[0] || null;
  }

  // Update
  static async updateState(id, state_name, country_id, updated_id) {
    const [result] = await pool.execute(
      `UPDATE state_master 
       SET state_name = ?, 
           country_id = ?, 
           updated_id = ?, 
           updated_at = NOW() 
       WHERE state_id = ? AND is_deleted = 'N'`,
      [state_name, country_id, updated_id, id]
    );
    return result;
  }

  // Soft delete
  static async deleteState(state_id, deleted_id) {
    const [result] = await pool.execute(
      `UPDATE state_master 
       SET is_deleted = 'Y', 
           deleted_at = NOW(), 
           deleted_id = ? 
       WHERE state_id = ? AND is_deleted = 'N'`,
      [deleted_id, state_id]
    );
    return result;
  }
}

module.exports = State;

