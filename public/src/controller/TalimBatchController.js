const path = require("path");
const Model = require("../model/TalimBatchModel");

// List page handler (API route)
exports.getTalimBatchesData = async (req, res) => {
    try {
        const result = await Model.getAll();
        
        // Normalize the database result
        const rows = Array.isArray(result) ? result : result?.rows || [];
        
        // Convert Y/N to boolean for frontend
        const formattedRows = rows.map(row => ({
            ...row,
            isActive: row.is_active === 'Y'
        }));
        
        res.json({
            data: formattedRows,
            total: formattedRows.length
        });
    } catch (err) {
        console.error("Error fetching talim batch list:", err);
        res.status(500).json({ 
            success: false,
            message: "Error fetching talim batch list" 
        });
    }
};

// Get single talim batch
exports.getTalimBatchById = async (req, res) => {
    try {
        const batch = await Model.getById(req.params.id);
        if (!batch) {
            return res.status(404).json({ 
                success: false,
                message: "Talim batch not found" 
            });
        }
        res.json({
            success: true,
            data: { ...batch, isActive: batch.is_active === 'Y' }
        });
    } catch (err) {
        console.error("Error fetching talim batch:", err);
        res.status(500).json({ 
            success: false,
            message: "Error fetching talim batch" 
        });
    }
};

// ...existing code...

exports.postTalimBatch = async (req, res) => {
    try {
        console.log('Received request body:', req.body);
        const { talim_year, batch, startDate, endDate, isActive } = req.body;

        // Basic validation
        if (!talim_year || !batch) {
            return res.status(400).json({ 
                success: false, 
                message: "Talim year and batch are required" 
            });
        }

        // Normalize all values to match DB schema
        const batchData = {
            talim_year: String(talim_year).trim(),
            talim_batch: batch === 'First' ? 'F' : batch === 'Second' ? 'S' : null,
            start_date: startDate ? new Date(startDate).toISOString().slice(0, 19).replace('T', ' ') : null,
            end_date: endDate ? new Date(endDate).toISOString().slice(0, 19).replace('T', ' ') : null,
            is_active: isActive === true || isActive === 'Y' ? 'Y' : 'N',
            created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
            created_id: 1,
            updated_at: null,
            updated_id: null,
            is_deleted: 'N',
            deleted_at: null,
            deleted_id: null
        };

        // Validate normalized data
        if (!batchData.talim_batch) {
            return res.status(400).json({
                success: false,
                message: "Batch must be either 'First' or 'Second'"
            });
        }

        console.log('Normalized batch data:', batchData);

        // Ensure no undefined values
        Object.keys(batchData).forEach(key => {
            if (batchData[key] === undefined) {
                batchData[key] = null;
            }
        });

        const id = await Model.addTalimBatch(batchData);
        
        return res.status(201).json({
            success: true,
            message: "Talim batch added successfully",
            id: id
        });

    } catch (err) {
        console.error("Error adding talim batch:", err);
        console.log('Full error details:', {
            message: err.message,
            stack: err.stack,
            code: err.code,
            sqlMessage: err.sqlMessage
        });

        return res.status(500).json({
            success: false,
            message: "Error adding talim batch",
            details: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

// ...existing code...

// Update existing talim batch
exports.updateTalimBatch = async (req, res) => {
    try {
        const { id } = req.params;
        const { talim_year, batch, startDate, endDate, isActive } = req.body;
        
        const batchData = {
            talim_year,
            talim_batch: batch === 'First' ? 'F' : 'S',
            start_date: startDate,
            end_date: endDate,
            is_active: isActive ? 'Y' : 'N',
            updated_id: 1 // Replace with actual user ID from auth
        };
        
        const result = await Model.updateTalimBatch(id, batchData);
        if (!result || result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Talim batch not found"
            });
        }
        
        res.json({
            success: true,
            message: "Talim batch updated successfully"
        });
    } catch (err) {
        console.error("Error updating talim batch:", err);
        res.status(500).json({
            success: false,
            message: "Error updating talim batch"
        });
    }
};

// Delete talim batch
exports.deleteTalimBatch = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted_id = 1; // Replace with actual user ID from auth
        
        const result = await Model.deleteTalimBatch(id, deleted_id);
        if (!result || result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Talim batch not found"
            });
        }
        
        res.json({
            success: true,
            message: "Talim batch deleted successfully"
        });
    } catch (err) {
        console.error("Error deleting talim batch:", err);
        res.status(500).json({
            success: false,
            message: "Error deleting talim batch"
        });
    }
};