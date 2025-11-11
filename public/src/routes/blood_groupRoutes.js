const express = require("express");
const router = express.Router();
const blood_groupController = require("../controller/blood_groupController");

// Error handler middleware
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// List page
router.get("/", asyncHandler(blood_groupController.getBloodGroupIndex));

// API endpoints with proper error handling
router.get("/list", asyncHandler(async (req, res) => {
    const data = await blood_groupController.getBloodGroupsData(req, res);
    res.status(200).json(data);
}));

router.get("/:id", asyncHandler(async (req, res) => {
    const data = await blood_groupController.getBloodGroupById(req, res);
    if (!data) {
        return res.status(404).json({ message: "Blood group not found" });
    }
    res.status(200).json(data);
}));

router.post("/addBloodGroup", asyncHandler(async (req, res) => {
    const data = await blood_groupController.postBloodGroup(req, res);
    res.status(201).json(data);
}));

router.put("/update/:id", asyncHandler(async (req, res) => {
    const data = await blood_groupController.updateBloodGroup(req, res);
    if (!data) {
        return res.status(404).json({ message: "Blood group not found" });
    }
    res.status(200).json(data);
}));

router.delete("/delete/:id", asyncHandler(async (req, res) => {
    const data = await blood_groupController.deleteBloodGroup(req, res);
    if (!data) {
        return res.status(404).json({ message: "Blood group not found" });
    }
    res.status(200).json({ message: "Blood group deleted successfully" });
}));

// Error handling middleware
router.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: "Internal Server Error",
        message: err.message
    });
});

module.exports = router;