const path = require("path");
const Model = require("../model/DistrictModel");
const viewsPath = path.join(__dirname, "..", "view");

// Show district list page
exports.getDistrictIndex = (req, res) => {
    res.sendFile(path.join(viewsPath, "Master", "District", "list.html"));
};

// API - fetch district list
exports.getDistrictsData = async (req, res) => {
  try {
    const rows = await Model.getAll();
    res.json(rows);
  } catch (err) {
    console.error("Error fetching district list:", err);
    res.status(500).json({ 
      success: false,
      message: "Error fetching district list",
      error: err.message 
    });
  }
};

// Add district
exports.postDistrict = async (req, res) => {
  try {
    const { country_id, state_id, district_name, created_id } = req.body;

    // Validation
    if (!district_name || !district_name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: "District name is required" 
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

    const id = await Model.addDistrict(
      district_name.trim(),
      created_id || req.user?.id || 1,
      country_id,
      state_id
    );

    res.json({ 
      success: true, 
      message: "District added successfully", 
      id 
    });
  } catch (err) {
    console.error("Error adding district:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error adding district",
      error: err.message 
    });
  }
};

// Get district by ID (for update modal)
exports.getDistrictById = async (req, res) => {
  try {
    const { id } = req.params;
    const district = await Model.getById(id);

    if (!district) {
      return res.status(404).json({ 
        success: false,
        message: "District not found" 
      });
    }

    res.json(district);
  } catch (err) {
    console.error("Error fetching district:", err);
    res.status(500).json({ 
      success: false,
      message: "Error fetching district",
      error: err.message 
    });
  }
};

// Update district
exports.updateDistrict = async (req, res) => {
  try {
    const { id } = req.params;
    const { state_id, district_name, country_id } = req.body;
    const updated_id = req.user?.id || 1;

    // Validation
    if (!district_name || !district_name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: "District name is required" 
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

    const result = await Model.updateDistrict(
      id,
      state_id,
      district_name.trim(),
      country_id,
      updated_id
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "District not found or already deleted" 
      });
    }

    res.json({ 
      success: true, 
      message: "District updated successfully" 
    });
  } catch (err) {
    console.error("Error updating district:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error updating district",
      error: err.message 
    });
  }
};

// Delete district
exports.deleteDistrict = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted_id = req.user?.id || 1;

    const result = await Model.deleteDistrict(id, deleted_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "District not found or already deleted" 
      });
    }

    res.json({ 
      success: true, 
      message: "District deleted successfully" 
    });
  } catch (err) {
    console.error("Error deleting district:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error deleting district",
      error: err.message 
    });
  }
};