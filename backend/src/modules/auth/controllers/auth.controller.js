const authService = require("../services/auth.service");
const { asyncHandler } = require("../../../shared/utils/asyncHandler");
const { cookieOptions } = require("../../../shared/utils/constants");

/**
 * @desc    Login user
 * @route   POST /auth/login
 * @access  Public
 */
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { user, token } = await authService.login(email, password);

  res.cookie("token", token, cookieOptions);
  res.status(200).json({
    success: true,
    message: "Login successful",
    user,
  });
});

/**
 * @desc    Register new user
 * @route   POST /auth/signup
 * @access  Public
 */
exports.register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  const { user } = await authService.register({ username, email, password });

  res.status(201).json({
    success: true,
    message: "User created successfully",
    user,
  });
});

/**
 * @desc    Logout user
 * @route   POST /auth/logout
 * @access  Private
 */
exports.logout = asyncHandler(async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
});

/**
 * @desc    Forgot password - send reset code
 * @route   POST /auth/forgot-password
 * @access  Public
 */
exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  await authService.forgotPassword(email);

  res.status(200).json({
    success: true,
    message: "Password reset email sent",
  });
});

/**
 * @desc    Reset password with code
 * @route   POST /auth/reset-password
 * @access  Public
 */
exports.resetPassword = asyncHandler(async (req, res) => {
  const { email, code, newPassword } = req.body;

  await authService.resetPassword(email, code, newPassword);

  res.status(200).json({
    success: true,
    message: "Password reset successful",
  });
});

/**
 * @desc    Google OAuth callback handler
 * @route   GET /auth/google/callback
 * @access  Public
 */
exports.googleCallback = asyncHandler(async (req, res) => {
  const token = authService.generateToken(req.user._id, req.user.email, "7d");
  const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
  res.redirect(`${clientUrl}/auth-success?token=${token}`);
});

/**
 * @desc    Get current user
 * @route   GET /auth/me
 * @access  Private
 */
exports.getCurrentUser = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});
