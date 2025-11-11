const pool = require("../config/db");

class Taluka {
  // Create
  static async addTaluka(country_id, state_id, district_id, taluka_name, created_id) {
    const [result] = await pool.execute(
      `INSERT INTO taluka_master (country_id, state_id, district_id, taluka_name, created_id, created_at) 
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [country_id, state_id, district_id, taluka_name, created_id]
    );
    return result.insertId;
  }

  // Read all - Removed sevak_master join
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT 
        taluka_master.taluka_id,
        taluka_master.taluka_name,
        taluka_master.country_id,
        taluka_master.state_id,
        taluka_master.district_id,
        country_master.country_name,
        state_master.state_name,
        district_master.district_name
      FROM taluka_master
      LEFT JOIN country_master ON country_master.country_id = taluka_master.country_id
      LEFT JOIN state_master ON state_master.state_id = taluka_master.state_id
      LEFT JOIN district_master ON district_master.district_id = taluka_master.district_id
      WHERE taluka_master.is_deleted = 'N'
      ORDER BY taluka_master.taluka_name ASC
    `);
    return rows;
  }

  // Read by ID
  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT 
        taluka_master.taluka_id,
        taluka_master.taluka_name,
        taluka_master.country_id,
        taluka_master.state_id,
        taluka_master.district_id,
        country_master.country_name,
        state_master.state_name,
        district_master.district_name,
        taluka_master.created_at,
        taluka_master.updated_at
      FROM taluka_master
      LEFT JOIN country_master ON country_master.country_id = taluka_master.country_id
      LEFT JOIN state_master ON state_master.state_id = taluka_master.state_id
      LEFT JOIN district_master ON district_master.district_id = taluka_master.district_id
      WHERE taluka_master.taluka_id = ? AND taluka_master.is_deleted = 'N'`,
      [id]
    );
    return rows[0] || null;
  }

  // Update
  static async updateTaluka(id, country_id, state_id, district_id, taluka_name, updated_id) {
    const [result] = await pool.execute(
      `UPDATE taluka_master 
       SET country_id = ?, 
           state_id = ?, 
           district_id = ?, 
           taluka_name = ?, 
           updated_id = ?, 
           updated_at = NOW() 
       WHERE taluka_id = ? AND is_deleted = 'N'`,
      [country_id, state_id, district_id, taluka_name, updated_id, id]
    );
    return result;
  }

  // Soft delete
  static async deleteTaluka(taluka_id, deleted_id) {
    const [result] = await pool.execute(
      `UPDATE taluka_master 
       SET is_deleted = 'Y', 
           deleted_at = NOW(), 
           deleted_id = ? 
       WHERE taluka_id = ? 
         AND is_deleted = 'N'`, 
      [deleted_id, taluka_id]
    );
    return result;
  }
}

module.exports = Taluka;