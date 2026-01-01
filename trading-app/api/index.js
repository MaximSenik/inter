require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Paths for storing keys (temporary for runtime, ideally use a secure storage in production)
const PRIVATE_KEY_PATH = path.join(__dirname, 'private_key.pem');
const PUBLIC_KEY_PATH = path.join(__dirname, 'public_key.pem');

// Function to generate RSA key pair if not already present
let privateKey, publicKey;
try {
  if (fs.existsSync(PRIVATE_KEY_PATH) && fs.existsSync(PUBLIC_KEY_PATH)) {
    privateKey = fs.readFileSync(PRIVATE_KEY_PATH, 'utf8');
    publicKey = fs.readFileSync(PUBLIC_KEY_PATH, 'utf8');
    console.log('Loaded existing RSA key pair');
  } else {
    const { publicKey: pub, privateKey: priv } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
    });
    privateKey = priv;
    publicKey = pub;
    // Save keys temporarily (in production, use secure storage like a vault)
    fs.writeFileSync(PRIVATE_KEY_PATH, privateKey);
    fs.writeFileSync(PUBLIC_KEY_PATH, publicKey);
    console.log('Generated new RSA key pair');
  }
} catch (error) {
  console.error('Error generating or loading RSA key pair:', error);
  process.exit(1);
}

// Make keys available to other modules (only public key should be shared)
const jwtConfig = {
  privateKey,
  publicKey,
  signOptions: { expiresIn: '1h', algorithm: 'RS256' },
  verifyOptions: { algorithms: ['RS256'] }
};

// Export jwtConfig for use in other modules
module.exports.jwtConfig = jwtConfig;

const stockRoutes = require('./src/routes/stock');
const strategyRoutes = require('./src/routes/strategy');
const authRoutes = require('./src/routes/auth');
const authMiddleware = require('./src/middleware/auth');

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes without authentication
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Trading API' });
});
app.use('/api/auth', authRoutes);

// Apply auth middleware to protected routes
app.use('/api/stocks', authMiddleware, stockRoutes);
app.use('/api/strategies', authMiddleware, strategyRoutes);

// Only start the server if not in test environment
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;
