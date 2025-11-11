const express = require('express');
const router = express.Router();
const controller = require('../controller/TalimBatchController');

// API Routes
router.get('/list', controller.getTalimBatchesData);
router.get('/:id', controller.getTalimBatchById);
router.post('/addTalim', controller.postTalimBatch);
router.put('/update/:id', controller.updateTalimBatch);
router.delete('/delete/:id', controller.deleteTalimBatch);

module.exports = router;