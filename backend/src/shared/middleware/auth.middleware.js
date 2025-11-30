const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { AppError } = require("../utils/errors");

/**
 * Authentication middleware
 * Verifies JWT token from cookies or Authorization header
 */
const authenticate = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new AppError("No token provided", 401);
    }

    const decoded = jwt.verify(token, process.env.JWT);

    // Optionally fetch full user data
    const user = await User.findById(decoded.id).select(
      "-password -code -expires"
    );
    if (!user) {
      throw new AppError("User not found", 401);
    }

    req.userId = decoded.id;
    req.user = user;
    next();
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ message: err.message });
    }
    res.status(401).json({ message: "Unauthorized" });
  }
};

/**
 * Optional authentication middleware
 * Sets user data if token is valid, but doesn't require it
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT);
      req.userId = decoded.id;
      req.user = await User.findById(decoded.id).select(
        "-password -code -expires"
      );
    }
    next();
  } catch {
    // Continue without authentication
    next();
  }
};

module.exports = {
  authenticate,
  optionalAuth,
};
