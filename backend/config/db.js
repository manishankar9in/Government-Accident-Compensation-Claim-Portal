const mongoose = require('mongoose');
const dns = require('dns');

// Force Node.js to resolve IPv4 first, preventing local Windows DNS ECONNREFUSED on MongoDB Atlas SRV connection
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('ipv4first');
}

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/accident-claim-portal');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB Connection Error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
