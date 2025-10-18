// Quick test to verify server setup
const mongoose = require('mongoose');
require('dotenv').config();

console.log('Testing server configuration...');

// Test environment variables
if (!process.env.JWT_SECRET) {
  console.error('❌ JWT_SECRET not set');
} else {
  console.log('✅ JWT_SECRET configured');
}

if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI not set');
} else {
  console.log('✅ MONGODB_URI configured');
}

// Test MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connection successful');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
  });