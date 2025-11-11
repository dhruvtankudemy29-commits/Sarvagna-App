
const path = require("path");
const BloodGroup = require("../model/blood_groupModel");
const viewsPath = path.join(__dirname, "..", "view");

// Show blood group list page
exports.getBloodGroupIndex = (req, res) => {
    res.sendFile(path.join(viewsPath, "Master", "blood_group", "list.html"));
};

// API - fetch blood group list
exports.getBloodGroupsData = async (req, res) => {
  try {
    const rows = await BloodGroup.getAll();
    res.json(rows);
  } catch (err) {
    console.error("Error fetching blood group list:", err);
    res.status(500).json({ message: "Error fetching blood group list" });
  }
};

// Add blood group
exports.postBloodGroup = async (req, res) => {
  try {
    const { blood_group_name, created_id } = req.body;
    
    if (!blood_group_name) {
      return res.status(400).json({ success: false, message: "Blood group name is required" });
    }
    
    const id = await BloodGroup.addBloodGroup(blood_group_name, created_id || 1);
    res.json({ success: true, message: "Blood group added successfully", id });
  } catch (err) {
    console.error("Error adding blood group:", err);
    res.status(500).json({ success: false, message: "Error adding blood group" });
  }
};

// Get blood group by ID
exports.getBloodGroupById = async (req, res) => {
  try {
    const { id } = req.params;
    const bloodGroup = await BloodGroup.getBloodGroupById(id);
    
    if (!bloodGroup) {
      return res.status(404).json({ message: "Blood group not found" });
    }
    
    res.json(bloodGroup);
  } catch (err) {
    console.error("Error fetching blood group:", err);
    res.status(500).json({ message: "Error fetching blood group" });
  }
};

// Update blood group
exports.updateBloodGroup = async (req, res) => {
  try {
    const { id } = req.params;
    const { blood_group_name } = req.body;
    const updated_id = 1; // Should be from req.user.id in production
    
    if (!blood_group_name) {
      return res.status(400).json({ success: false, message: "Blood group name is required" });
    }
    
    await BloodGroup.updateBlood_Group(id, blood_group_name, updated_id);
    res.json({ success: true, message: "Blood group updated successfully" });
  } catch (err) {
    console.error("Error updating blood group:", err);
    res.status(500).json({ success: false, message: "Error updating blood group" });
  }
};

// Delete blood group
exports.deleteBloodGroup = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted_id = 1; // Should be from req.user.id in production
    
    const result = await BloodGroup.deleteBloodGroup(id, deleted_id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Blood group not found" });
    }
    
    res.json({ success: true, message: "Blood group deleted successfully" });
  } catch (err) {
    console.error("Error deleting blood group:", err);
    res.status(500).json({ success: false, message: "Error deleting blood group" });
  }
};
