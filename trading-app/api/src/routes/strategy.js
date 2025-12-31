const express = require('express');
const router = express.Router();
const strategyController = require('../controllers/strategyController');

// Routes for trading strategy management
router.post('/create', strategyController.createStrategy);
router.get('/list', strategyController.getStrategies);
router.put('/:id', strategyController.updateStrategy);
router.delete('/:id', strategyController.deleteStrategy);

module.exports = router;
