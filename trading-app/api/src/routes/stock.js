const express = require('express');
const router = express.Router();
const { setStockList } = require('../../../engine/main');

router.post('/set-list', (req, res) => {
    const { list } = req.body;
    if (!Array.isArray(list)) {
        return res.status(400).json({ error: 'List must be an array of symbols' });
    }
    setStockList(list);
    res.json({ message: 'Stock list updated', list });
});

module.exports = router;