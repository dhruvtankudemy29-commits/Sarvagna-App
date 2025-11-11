const path = require("path");
const Model = require("../model/TalukaModel");
const viewsPath = path.join(__dirname, "..", "view");

// Show taluka list page
exports.getTalukaIndex = (req, res) => {
    res.sendFile(path.join(viewsPath, "Master", "Taluka", "list.html"));
};

// API - fetch taluka list
exports.getTalukasData = async (req, res) => {
  try {
    const rows = await Model.getAll();
    res.json(rows);
  } catch (err) {
    console.error("Error fetching taluka list:", err);
    res.status(500).json({ 
      success: false,
      message: "Error fetching taluka list",
      error: err.message 
    });
  }
};

// Add taluka
exports.postTaluka = async (req, res) => {
  try {
    const { country_id, state_id, district_id, taluka_name, created_id } = req.body;

    // Validation
    if (!taluka_name || !taluka_name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: "Taluka name is required" 
      });
    }

    if (!country_id) {
      return res.status(400).json({ 
        success: false, 
        message: "Country is required" 
      });
    }

    if (!state_id) {
      return res.status(400).json({ 
        success: false, 
        message: "State is required" 
      });
    }

    if (!district_id) {
      return res.status(400).json({ 
        success: false, 
        message: "District is required" 
      });
    }

    const id = await Model.addTaluka(
      country_id,
      state_id,
      district_id,
      taluka_name.trim(),
      created_id || req.user?.id || 1
    );

    res.json({ 
      success: true, 
      message: "Taluka added successfully", 
      id 
    });
  } catch (err) {
    console.error("Error adding taluka:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error adding taluka",
      error: err.message 
    });
  }
};

// Get taluka by ID
exports.getTalukaById = async (req, res) => {
  try {
    const { id } = req.params;
    const taluka = await Model.getById(id);

    if (!taluka) {
      return res.status(404).json({ 
        success: false,
        message: "Taluka not found" 
      });
    }

    res.json(taluka);
  } catch (err) {
    console.error("Error fetching taluka:", err);
    res.status(500).json({ 
      success: false,
      message: "Error fetching taluka",
      error: err.message 
    });
  }
};

// Update taluka
exports.updateTaluka = async (req, res) => {
  try {
    const { id } = req.params;
    const { country_id, state_id, district_id, taluka_name } = req.body;
    const updated_id = req.user?.id || 1;

    // Validation
    if (!taluka_name || !taluka_name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: "Taluka name is required" 
      });
    }

    if (!country_id) {
      return res.status(400).json({ 
        success: false, 
        message: "Country is required" 
      });
    }

    if (!state_id) {
      return res.status(400).json({ 
        success: false, 
        message: "State is required" 
      });
    }

    if (!district_id) {
      return res.status(400).json({ 
        success: false, 
        message: "District is required" 
      });
    }

    const result = await Model.updateTaluka(
      id,
      country_id,
      state_id,
      district_id,
      taluka_name.trim(),
      updated_id
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Taluka not found or already deleted" 
      });
    }

    res.json({ 
      success: true, 
      message: "Taluka updated successfully" 
    });
  } catch (err) {
    console.error("Error updating taluka:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error updating taluka",
      error: err.message 
    });
  }
};

// Delete taluka
exports.deleteTaluka = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted_id = req.user?.id || 1;

    const result = await Model.deleteTaluka(id, deleted_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Taluka not found or already deleted" 
      });
    }

    res.json({ 
      success: true, 
      message: "Taluka deleted successfully" 
    });
  } catch (err) {
    console.error("Error deleting taluka:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error deleting taluka",
      error: err.message 
    });
  }
};