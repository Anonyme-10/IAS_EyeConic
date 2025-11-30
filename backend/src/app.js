const cookieParser = require("cookie-parser");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const passport = require("passport");
const http = require("http");
const { Server } = require("socket.io");

// Load environment variables
dotenv.config();

// Import configurations
const { connectDatabase, configurePassport } = require("./config");
const mailService = require("./shared/services/mail.service");
const { corsOrigins } = require("./shared/utils/constants");
const { errorHandler, notFoundHandler } = require("./shared/middleware");

// Import routes
const { authRoutes } = require("./modules/auth");
const { userRoutes } = require("./modules/user");

// Initialize app
const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: corsOrigins,
    credentials: true,
  },
});

// Connect to database
connectDatabase();

// Initialize services
mailService.init();

// Configure passport
configurePassport();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());

// CORS configuration
app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  })
);

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

// Machine Monitoring routes (ES module - requires dynamic import)
(async () => {
  try {
    const { machineMonitoringRoutes, machineMonitoringService } = await import("./modules/machineMonitoring/index.js");
    app.use("/api/machine-monitoring", machineMonitoringRoutes);
    
    // Initialize Machine Monitoring Service
    await machineMonitoringService.initialize(io);
    machineMonitoringService.startEmitting();
    console.log("✓ Machine Monitoring routes loaded and service started");
  } catch (error) {
    console.error("Failed to load Machine Monitoring:", error.message);
  }
})();

// Olive Mill routes (ES module - requires dynamic import)
(async () => {
  try {
    const { oliveMillRoutes, oliveMillMonitoringService } = await import("./modules/oliveMill/index.js");
    app.use("/api/olive-mill", oliveMillRoutes);
    
    // Initialize Olive Mill Monitoring Service
    oliveMillMonitoringService.initialize(io);
    oliveMillMonitoringService.startMonitoring();
    console.log("✓ Olive Mill routes loaded and service started");
  } catch (error) {
    console.error("Failed to load Olive Mill:", error.message);
  }
})();

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log(`✓ Client connected: ${socket.id}`);
  
  socket.on("disconnect", () => {
    console.log(`✗ Client disconnected: ${socket.id}`);
  });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`🫒 Olive Mill Dashboard: http://localhost:${port}/api/olive-mill/dashboard-summary`);
});

module.exports = app;
