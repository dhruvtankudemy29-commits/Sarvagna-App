// TalimBatchModel.js
const db = require('../config/db'); // Adjust path as needed

class TalimBatch {
    static async addTalimBatch(data) {
        const query = `
            INSERT INTO talim_batch_master (
                talim_year,
                talim_batch,
                start_date,
                end_date,
                is_active,
                created_at,
                created_id,
                is_deleted
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        // Ensure all values are explicitly defined (no undefined values)
        const values = [
            data.talim_year || null,
            data.talim_batch || null,
            data.start_date || null,
            data.end_date || null,
            data.is_active || 'N',
            data.created_at || new Date().toISOString().slice(0, 19).replace('T', ' '),
            data.created_id || null,
            data.is_deleted || 'N'
        ];
        
        const [result] = await db.execute(query, values);
        return result.insertId;
    }

    static async getAll() {
        const query = `
            SELECT * FROM talim_batch_master 
            WHERE is_deleted = 'N' 
            ORDER BY talim_year DESC, talim_batch DESC
        `;
        const [rows] = await db.execute(query);
        return rows;
    }

    static async getById(id) {
        const query = `
            SELECT * FROM talim_batch_master 
            WHERE talim_batch_id = ? AND is_deleted = 'N'
        `;
        const [rows] = await db.execute(query, [id]);
        return rows[0];
    }

    static async updateTalimBatch(id, data) {
        const query = `
            UPDATE talim_batch_master 
            SET talim_year = ?,
                talim_batch = ?,
                start_date = ?,
                end_date = ?,
                is_active = ?,
                updated_at = ?,
                updated_id = ?
            WHERE talim_batch_id = ? AND is_deleted = 'N'
        `;
        
        const values = [
            data.talim_year || null,
            data.talim_batch || null,
            data.start_date || null,
            data.end_date || null,
            data.is_active || 'N',
            new Date().toISOString().slice(0, 19).replace('T', ' '),
            data.updated_id || null,
            id
        ];
        
        const [result] = await db.execute(query, values);
        return result;
    }

    static async deleteTalimBatch(id, deleted_id) {
        const query = `
            UPDATE talim_batch_master 
            SET is_deleted = 'Y',
                deleted_at = ?,
                deleted_id = ?
            WHERE talim_batch_id = ?
        `;
        
        const values = [
            new Date().toISOString().slice(0, 19).replace('T', ' '),
            deleted_id || null,
            id
        ];
        
        const [result] = await db.execute(query, values);
        return result;
    }
}

module.exports = TalimBatch;