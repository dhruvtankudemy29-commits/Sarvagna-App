const pool = require("../config/db");

class Grade {
    // Create
    static async addGrade(grade_name, created_id) {
        const [result] = await pool.execute(
            `INSERT INTO grade_master (grade_name, created_at, created_id, is_deleted) 
             VALUES (?, NOW(), ?, 'N')`,
            [grade_name, created_id]
        );
        return result.insertId;
    }

    // Read all
    static async getAll() {
        const [rows] = await pool.execute(`
            SELECT 
                gm.grade_id,
                gm.grade_name,
                gm.created_at,
                gm.updated_at,
                CONCAT(IFNULL(sm.first_name, ''), ' ', IFNULL(sm.middle_name, ''), ' ', IFNULL(sm.last_name, '')) AS full_name
            FROM grade_master gm
            LEFT JOIN sevak_master sm ON sm.sevak_id = gm.created_id
            WHERE gm.is_deleted = 'N'
            ORDER BY gm.grade_name ASC
        `);
        return rows;
    }

    // Read by ID
    static async getById(id) {
        const [rows] = await pool.execute(
            `SELECT * FROM grade_master 
             WHERE grade_id = ? AND is_deleted = 'N'`,
            [id]
        );
        return rows[0];
    }

    // Update
    static async updateGrade(id, grade_name, updated_id) {
        const [result] = await pool.execute(
            `UPDATE grade_master 
             SET grade_name = ?, updated_id = ?, updated_at = NOW() 
             WHERE grade_id = ? AND is_deleted = 'N'`,
            [grade_name, updated_id, id]
        );
        return result;
    }

    // Soft delete
    static async deleteGrade(grade_id, deleted_id) {
        const [result] = await pool.execute(
            `UPDATE grade_master 
             SET is_deleted = 'Y', deleted_at = NOW(), deleted_id = ? 
             WHERE grade_id = ? AND is_deleted = 'N'`,
            [deleted_id, grade_id]
        );
        return result;
    }
}

module.exports = Grade;