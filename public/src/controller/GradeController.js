const path = require("path");
const Grade = require("../model/GradeModel");
const viewsPath = path.join(__dirname, "..", "view");

// Show grade list page
exports.getGradeIndex = (req, res) => {
    res.sendFile(path.join(viewsPath, "Master", "Grade", "list.html"));
};

// API - fetch grade list
exports.getGradesData = async (req, res) => {
    try {
        const rows = await Grade.getAll();
        res.json(rows);
    } catch (err) {
        console.error("Error fetching grade list:", err);
        res.status(500).json({ message: "Error fetching grade list" });
    }
};

// Add grade
exports.postGrade = async (req, res) => {
    try {
        const { grade_name, created_id } = req.body;
        
        if (!grade_name || !grade_name.trim()) {
            return res.status(400).json({ 
                success: false, 
                message: "Grade name is required" 
            });
        }
        
        const id = await Grade.addGrade(grade_name.trim(), created_id || 1);
        res.json({ 
            success: true, 
            message: "Grade added successfully", 
            id 
        });
    } catch (err) {
        console.error("Error adding grade:", err);
        res.status(500).json({ 
            success: false, 
            message: "Error adding grade" 
        });
    }
};

// Get grade by ID
exports.getGradeById = async (req, res) => {
    try {
        const { id } = req.params;
        const grade = await Grade.getById(id);
        
        if (!grade) {
            return res.status(404).json({ 
                message: "Grade not found" 
            });
        }
        
        res.json(grade);
    } catch (err) {
        console.error("Error fetching grade:", err);
        res.status(500).json({ message: "Error fetching grade" });
    }
};

// Update grade
exports.updateGrade = async (req, res) => {
    try {
        const { id } = req.params;
        const { grade_name } = req.body;
        const updated_id = 1; // Replace with actual user ID from auth
        
        if (!grade_name || !grade_name.trim()) {
            return res.status(400).json({ 
                success: false, 
                message: "Grade name is required" 
            });
        }
        
        const result = await Grade.updateGrade(id, grade_name.trim(), updated_id);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ 
                success: false, 
                message: "Grade not found" 
            });
        }
        
        res.json({ 
            success: true, 
            message: "Grade updated successfully" 
        });
    } catch (err) {
        console.error("Error updating grade:", err);
        res.status(500).json({ 
            success: false, 
            message: "Error updating grade" 
        });
    }
};

// Delete grade
exports.deleteGrade = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted_id = 1; // Replace with actual user ID from auth
        
        const result = await Grade.deleteGrade(id, deleted_id);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ 
                success: false, 
                message: "Grade not found" 
            });
        }
        
        res.json({ 
            success: true, 
            message: "Grade deleted successfully" 
        });
    } catch (err) {
        console.error("Error deleting grade:", err);
        res.status(500).json({ 
            success: false, 
            message: "Error deleting grade" 
        });
    }
};