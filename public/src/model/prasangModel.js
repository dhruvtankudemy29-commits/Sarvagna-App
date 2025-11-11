const pool = require("../config/db");

class Prasang {
    // Create
    // ...existing code...

static async add(data) {
    const {
        talim_batch_id,
        sevak_id,
        prasang_date,
        prasang_title,
        vishay,
        description,
        attachement,
        original_attachement,
        action_date,
        status,
        grade_id,
        remark,
        created_id
    } = data;

    const query = `
        INSERT INTO prasang_master (
            talim_batch_id, 
            sevak_id, 
            prasang_date, 
            prasang_title, 
            vishay,
            description, 
            attachement, 
            original_attachement, 
            action_date,
            status, 
            grade_id, 
            remark, 
            is_deleted,
            created_at, 
            created_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'N', NOW(), ?)
    `;

    const values = [
        talim_batch_id,
        sevak_id,
        prasang_date,
        prasang_title,
        vishay,
        description,
        attachement,
        original_attachement,
        action_date,
        status,
        grade_id,
        remark,
        created_id
    ];

    const [result] = await pool.execute(query, values);
    return result.insertId;
}

// ...existing code...

    // Read all with filters
    static async getAll(filters = {}) {
        const {
            talim_batch_id,
            sevak_id,
            status,
            grade_id,
            from_date,
            to_date,
            search,
            page = 1,
            limit = 10
        } = filters;

        let query = `
      SELECT 
        pm.prasang_id,
        pm.prasang_date,
        pm.prasang_title,
        pm.vishay,
        pm.description,
        pm.attachement,
        pm.original_attachement,
        pm.action_date,
        pm.status,
        pm.remark,
        sm.ytk_id,
        CONCAT(sm.first_name, ' ', sm.middle_name, ' ', sm.last_name) as sevak_name,
        CONCAT(tb.talim_year, '-', tb.talim_batch) as talim_batch,
        gm.grade_name,
        cm.city_name
      FROM prasang_master pm
      LEFT JOIN sevak_master sm ON sm.sevak_id = pm.sevak_id
      LEFT JOIN talim_batch_master tb ON tb.talim_batch_id = pm.talim_batch_id
      LEFT JOIN grade_master gm ON gm.grade_id = pm.grade_id
      LEFT JOIN city_master cm ON cm.city_id = sm.city_id
      WHERE pm.is_deleted = 'N'
    `;

        const params = [];

        if (talim_batch_id) {
            query += ` AND pm.talim_batch_id = ?`;
            params.push(talim_batch_id);
        }

        if (sevak_id) {
            query += ` AND pm.sevak_id = ?`;
            params.push(sevak_id);
        }

        if (status) {
            query += ` AND pm.status = ?`;
            params.push(status);
        }

        if (grade_id) {
            query += ` AND pm.grade_id = ?`;
            params.push(grade_id);
        }

        if (from_date) {
            query += ` AND pm.prasang_date >= ?`;
            params.push(from_date);
        }

        if (to_date) {
            query += ` AND pm.prasang_date <= ?`;
            params.push(to_date);
        }

        if (search) {
            query += ` AND (pm.prasang_title LIKE ? OR pm.vishay LIKE ? OR sm.ytk_id LIKE ?)`;
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }

        // Count total
        const countQuery = query.replace(/SELECT.*FROM/, 'SELECT COUNT(*) as total FROM');
        const [countResult] = await pool.execute(countQuery, params);
        const total = countResult[0]?.total || 0;
        // Add pagination
        query += ` ORDER BY pm.prasang_date DESC LIMIT ? OFFSET ?`;
        const offset = (page - 1) * limit;
        params.push(parseInt(limit), offset);

        const [rows] = await pool.execute(query, params);

        return {
            data: rows,
            total: total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(total / limit)
        };
    }

    // Read by ID
    static async getById(id) {
        const [rows] = await pool.execute(
            `SELECT 
        pm.*,
        sm.ytk_id,
        CONCAT(sm.first_name, ' ', sm.middle_name, ' ', sm.last_name) as sevak_name,
        CONCAT(tb.talim_year, '-', tb.talim_batch) as talim_batch,
        gm.grade_name,
        cm.city_name
      FROM prasang_master pm
      LEFT JOIN sevak_master sm ON sm.sevak_id = pm.sevak_id
      LEFT JOIN talim_batch_master tb ON tb.talim_batch_id = pm.talim_batch_id
      LEFT JOIN grade_master gm ON gm.grade_id = pm.grade_id
      LEFT JOIN city_master cm ON cm.city_id = sm.city_id
      WHERE pm.prasang_id = ? AND pm.is_deleted = 'N'`,
            [id]
        );
        return rows[0];
    }

    // Update
    static async update(id, data, updated_id) {
        const {
            talim_batch_id,
            sevak_id,
            prasang_date,
            prasang_title,
            vishay,
            description,
            attachement,
            original_attachement,
            status,
            grade_id,
            remark
        } = data;

        const [result] = await pool.execute(
            `UPDATE prasang_master SET 
        talim_batch_id = ?, sevak_id = ?, prasang_date = ?, prasang_title = ?,
        vishay = ?, description = ?, attachement = ?, original_attachement = ?,
        status = ?, grade_id = ?, remark = ?, updated_at = NOW(), updated_id = ?
      WHERE prasang_id = ?`,
            [
                talim_batch_id, sevak_id, prasang_date, prasang_title, vishay,
                description, attachement, original_attachement, status, grade_id,
                remark, updated_id, id
            ]
        );
        return result;
    }

    // Soft delete
    static async delete(id, deleted_id) {
        const [result] = await pool.execute(
            `UPDATE prasang_master 
       SET is_deleted = 'Y', deleted_at = NOW(), deleted_id = ? 
       WHERE prasang_id = ? AND is_deleted = 'N'`,
            [deleted_id, id]
        );
        return result;
    }

    // Add document
    static async addDocument(prasang_id, document_name) {
        const [result] = await pool.execute(
            `INSERT INTO prasang_documents (prasang_id, document_name, created_at) 
       VALUES (?, ?, NOW())`,
            [prasang_id, document_name]
        );
        return result.insertId;
    }

    // Get documents
    static async getDocuments(prasang_id) {
        const [rows] = await pool.execute(
            `SELECT * FROM prasang_documents WHERE prasang_id = ?`,
            [prasang_id]
        );
        return rows;
    }
}

module.exports = Prasang;