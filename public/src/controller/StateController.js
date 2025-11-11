const path = require("path");
const Model = require("../model/StateModel");
const viewsPath = path.join(__dirname, "..", "view");

// Show state list page (if using server-side rendering)
exports.getStateIndex = (req, res) => {
  res.sendFile(path.join(viewsPath, "Master", "State", "list.html"));
};

// API - fetch state list
exports.getStatesData = async (req, res) => {
  try {
    const rows = await Model.getAll();
    res.json(rows);
  } catch (err) {
    console.error("Error fetching state list:", err);
    res.status(500).json({ 
      success: false,
      message: "Error fetching state list",
      error: err.message 
    });
  }
};

// Add state
exports.postState = async (req, res) => {
  try {
    const { country_id, state_name, created_id } = req.body;

    // Validation
    if (!state_name || !state_name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: "State name is required" 
      });
    }

    if (!country_id) {
      return res.status(400).json({ 
        success: false, 
        message: "Country is required" 
      });
    }

    const id = await Model.addState(
      state_name.trim(), 
      created_id || req.user?.id || 1, // Use logged-in user ID if available
      country_id
    );

    res.json({ 
      success: true, 
      message: "State added successfully", 
      id 
    });
  } catch (err) {
    console.error("Error adding state:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error adding state",
      error: err.message 
    });
  }
};

// Get state by ID (for update modal)
exports.getStateById = async (req, res) => {
  try {
    const { id } = req.params;
    const state = await Model.getById(id);

    if (!state) {
      return res.status(404).json({ 
        success: false,
        message: "State not found" 
      });
    }

    res.json({
      success: true,
      data: state
    });
  } catch (err) {
    console.error("Error fetching state:", err);
    res.status(500).json({ 
      success: false,
      message: "Error fetching state",
      error: err.message 
    });
  }
};

// Update state
exports.updateState = async (req, res) => {
  try {
    const { id } = req.params;
    const { state_name, country_id } = req.body;
    const updated_id = req.user?.id || 1; // Use logged-in user ID if available

    // Validation
    if (!state_name || !state_name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: "State name is required" 
      });
    }

    if (!country_id) {
      return res.status(400).json({ 
        success: false, 
        message: "Country is required" 
      });
    }

    const result = await Model.updateState(
      id, 
      state_name.trim(), 
      country_id, 
      updated_id
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "State not found or already deleted" 
      });
    }

    res.json({ 
      success: true, 
      message: "State updated successfully" 
    });
  } catch (err) {
    console.error("Error updating state:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error updating state",
      error: err.message 
    });
  }
};

// Delete state
exports.deleteState = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted_id = req.user?.id || 1; // Use logged-in user ID if available

    const result = await Model.deleteState(id, deleted_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "State not found or already deleted" 
      });
    }

    res.json({ 
      success: true, 
      message: "State deleted successfully" 
    });
  } catch (err) {
    console.error("Error deleting state:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error deleting state",
      error: err.message 
    });
  }
};

