const path = require("path");
const Model = require("../model/CityModel");
const viewsPath = path.join(__dirname, "..", "view");

// Show city list page
exports.getCityIndex = (req, res) => {
  res.sendFile(path.join(viewsPath, "Master", "City", "list.html"));
};

// API - fetch city list
exports.getCityList = async (req, res) => {
  try {
    const rows = await Model.getAll();
    res.json(rows);
  } catch (err) {
    console.error("Error fetching city list:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching city list",
      error: err.message,
    });
  }
};

// Add new city
exports.postCity = async (req, res) => {
  try {
    const {
      country_id,
      state_id,
      district_id,
      taluka_id,
      city_name,
      pincode,
      created_id,
    } = req.body;

    // Validation
    if (!city_name || !city_name.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "City name is required" });
    }

    const id = await Model.addCity(
      country_id || null,
      state_id || null,
      district_id || null,
      taluka_id || null,
      city_name.trim(),
      pincode || null,
      created_id || req.user?.id || 1
    );

    res.json({
      success: true,
      message: "City added successfully",
      id,
    });
  } catch (err) {
    console.error("Error adding city:", err);
    res.status(500).json({
      success: false,
      message: "Error adding city",
      error: err.message,
    });
  }
};

// Get city by ID
exports.getCityById = async (req, res) => {
  try {
    const { id } = req.params;
    const city = await Model.getById(id);

    if (!city) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    res.json(city);
  } catch (err) {
    console.error("Error fetching city:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching city",
      error: err.message,
    });
  }
};

// Update city
exports.updateCity = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      country_id,
      state_id,
      district_id,
      taluka_id,
      city_name,
      pincode,
    } = req.body;
    const updated_id = req.user?.id || 1;

    // Validation
    if (!city_name || !city_name.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "City name is required" });
    }

    const result = await Model.updateCity(
      id,
      country_id || null,
      state_id || null,
      district_id || null,
      taluka_id || null,
      city_name.trim(),
      pincode || null,
      updated_id
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "City not found or already deleted",
      });
    }

    res.json({
      success: true,
      message: "City updated successfully",
    });
  } catch (err) {
    console.error("Error updating city:", err);
    res.status(500).json({
      success: false,
      message: "Error updating city",
      error: err.message,
    });
  }
};

// Delete city (soft delete)
exports.deleteCity = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted_id = req.user?.id || 1;

    const result = await Model.deleteCity(id, deleted_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "City not found or already deleted",
      });
    }

    res.json({
      success: true,
      message: "City deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting city:", err);
    res.status(500).json({
      success: false,
      message: "Error deleting city",
      error: err.message,
    });
  }
};
