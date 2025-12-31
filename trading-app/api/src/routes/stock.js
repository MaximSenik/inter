const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');

// Routes for stock management
router.post('/add', stockController.addStock);
router.get('/list', stockController.getStockList);
router.delete('/:id', stockController.removeStock);
router.get('/data/:symbol', stockController.getStockData);

module.exports = router;
