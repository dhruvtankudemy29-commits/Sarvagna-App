const express = require("express");
const router = express.Router();
const prasangController = require("../controller/prasangController");

// API endpoints
router.get("/list", prasangController.getPrasangsData);
router.get("/:id", prasangController.getPrasangById);
router.post("/add", prasangController.postPrasang);
router.put("/update/:id", prasangController.updatePrasang);
router.delete("/delete/:id", prasangController.deletePrasang);
router.get("/:id/documents", prasangController.getPrasangDocuments);

module.exports = router;