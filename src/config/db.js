const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/voltfix_ai';
    const conn = await mongoose.connect(mongoUri);
    console.log(`[VoltFix DB] MongoDB Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[VoltFix DB Error] Database Connection Failed: ${error.message}`);
    // Non-fatal warning log for setup phase
  }
};

module.exports = connectDB;
