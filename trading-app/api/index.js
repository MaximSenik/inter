require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const app = express();
const port = process.env.PORT || 3000;

const stockRoutes = require('./src/routes/stock');
const strategyRoutes = require('./src/routes/strategy');
const authMiddleware = require('./src/middleware/auth');

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(authMiddleware);

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Trading API' });
});

app.use('/api/stocks', stockRoutes);
app.use('/api/strategies', strategyRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
