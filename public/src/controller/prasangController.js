const Prasang = require("../model/prasangModel");

// Get all prasangs
exports.getPrasangsData = async (req, res) => {
  try {
    const filters = req.query;
    const result = await Prasang.getAll(filters);
    res.json(result);
  } catch (err) {
    console.error("Error fetching prasangs:", err);
    res.status(500).json({ message: "Error fetching prasangs" });
  }
};

// ...existing code...

// Add prasang
exports.postPrasang = async (req, res) => {
  try {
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
    } = req.body;

    // Basic validation
    if (!talim_batch_id || !sevak_id || !prasang_date || !prasang_title) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing"
      });
    }

    // Normalize the data to prevent undefined values
    const normalizedData = {
      talim_batch_id: Number(talim_batch_id) || null,
      sevak_id: Number(sevak_id) || null,
      prasang_date: prasang_date ? new Date(prasang_date).toISOString().slice(0, 19).replace('T', ' ') : null,
      prasang_title: prasang_title?.trim() || null,
      vishay: vishay?.trim() || null,
      description: description?.trim() || null,
      attachement: attachement?.trim() || null,
      original_attachement: original_attachement?.trim() || null,
      action_date: action_date ? new Date(action_date).toISOString().slice(0, 19).replace('T', ' ') : new Date().toISOString().slice(0, 19).replace('T', ' '),
      status: status?.trim() || 'New',
      grade_id: Number(grade_id) || null,
      remark: remark?.trim() || null,
      created_id: Number(created_id) || 1
    };

    // Log normalized data for debugging
    console.log('Normalized data:', normalizedData);

    const id = await Prasang.add(normalizedData);
    
    return res.status(201).json({ 
      success: true, 
      message: "Prasang added successfully", 
      id 
    });

  } catch (err) {
    console.error("Error adding prasang:", err);
    // Log full error details in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Full error:', {
        message: err.message,
        stack: err.stack,
        code: err.code,
        sqlMessage: err.sqlMessage
      });
    }
    return res.status(500).json({ 
      success: false, 
      message: "Error adding prasang",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// ...existing code...

// Get prasang by ID
exports.getPrasangById = async (req, res) => {
  try {
    const { id } = req.params;
    const prasang = await Prasang.getById(id);
    
    if (!prasang) {
      return res.status(404).json({ message: "Prasang not found" });
    }
    
    res.json(prasang);
  } catch (err) {
    console.error("Error fetching prasang:", err);
    res.status(500).json({ message: "Error fetching prasang" });
  }
};

// Update prasang
exports.updatePrasang = async (req, res) => {
  try {
    const { id } = req.params;
    const updated_id = req.body.updated_id || 1;
    
    const result = await Prasang.update(id, req.body, updated_id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Prasang not found" 
      });
    }
    
    res.json({ success: true, message: "Prasang updated successfully" });
  } catch (err) {
    console.error("Error updating prasang:", err);
    res.status(500).json({ success: false, message: "Error updating prasang" });
  }
};

// Delete prasang
exports.deletePrasang = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted_id = 1;
    
    const result = await Prasang.delete(id, deleted_id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Prasang not found" 
      });
    }
    
    res.json({ success: true, message: "Prasang deleted successfully" });
  } catch (err) {
    console.error("Error deleting prasang:", err);
    res.status(500).json({ success: false, message: "Error deleting prasang" });
  }
};

// Get prasang documents
exports.getPrasangDocuments = async (req, res) => {
  try {
    const { id } = req.params;
    const documents = await Prasang.getDocuments(id);
    res.json(documents);
  } catch (err) {
    console.error("Error fetching documents:", err);
    res.status(500).json({ message: "Error fetching documents" });
  }
};
