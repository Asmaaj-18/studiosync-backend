const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studiosync";
    
    console.log("🔗 Connecting to MongoDB...");
    
    const conn = await mongoose.connect(mongoURI);
    
    console.log("✅ MongoDB Connected:", conn.connection.host);
    console.log("📊 Database:", conn.connection.name);

    return conn;
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    console.log("⚠️  Continuing without MongoDB...");
    return null;
  }
};

module.exports = connectDB;