const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { jwtConfig } = require('../../index');

// Login route to generate JWT token
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === process.env.API_USERNAME && password === process.env.API_PASSWORD) {
    const token = jwt.sign({ username }, jwtConfig.privateKey, jwtConfig.signOptions);
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

module.exports = router;
