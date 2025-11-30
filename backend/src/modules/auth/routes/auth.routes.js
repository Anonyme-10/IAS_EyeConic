const express = require("express");
const passport = require("passport");
const authController = require("../controllers/auth.controller");
const { authenticate } = require("../../../shared/middleware/auth.middleware");
const { validate } = require("../../../shared/middleware/validate.middleware");
const {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} = require("../validation/auth.validation");

const router = express.Router();

// Initialize passport configuration
require("../../../config/passport");

// Public routes
router.post("/login", validate(loginSchema), authController.login);
router.post("/signup", validate(registerSchema), authController.register);
router.post("/logout", authController.logout);
router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  authController.forgotPassword
);
router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  authController.resetPassword
);

// Google OAuth routes
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  authController.googleCallback
);

// Protected routes
router.get("/me", authenticate, authController.getCurrentUser);

module.exports = router;
