const app = require("./config/server");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  console.log("🎵 Starting StudioSync Backend...");
  
  try {
    const dbConnection = await connectDB();
    
    app.listen(PORT, () => {
      console.log("");
      console.log("========================================");
      console.log("🚀 STUDIOSYNC BACKEND STARTED!");
      console.log("========================================");
      console.log(`Local:    http://localhost:${PORT}`);
      console.log(`Health:   http://localhost:${PORT}/api/health`);
      console.log(`Database: ${dbConnection ? "Connected ✅" : "Not connected ⚠️"}`);
      console.log("========================================");
      console.log("");
    });
    
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();