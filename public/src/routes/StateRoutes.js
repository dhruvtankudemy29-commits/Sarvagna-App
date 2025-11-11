const express = require('express');
const router = express.Router();
const stateController = require('../controller/StateController');

// Get state list page (if using server-side rendering)
router.get('/', stateController.getStateIndex);

// API Routes
router.get('/list', stateController.getStatesData);
router.get('/:id', stateController.getStateById);
router.post('/add', stateController.postState);
router.put('/update/:id', stateController.updateState);
router.delete('/delete/:id', stateController.deleteState);

module.exports = router;

