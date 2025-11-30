const mongoose = require("mongoose");

const connectDatabase = async () => {
  try {
    const mongoURI = process.env.MongoUrl;

    if (!mongoURI) {
      throw new Error("MongoDB connection string not provided");
    }

    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️  MongoDB disconnected");
    });
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

module.exports = connectDatabase;
