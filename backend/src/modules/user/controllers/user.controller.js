const userService = require("../services/user.service");
const { asyncHandler } = require("../../../shared/utils/asyncHandler");

/**
 * @desc    Get user profile
 * @route   GET /users/profile
 * @access  Private
 */
exports.getProfile = asyncHandler(async (req, res) => {
  const user = await userService.findById(req.userId);

  res.status(200).json({
    success: true,
    user,
  });
});

/**
 * @desc    Update user profile
 * @route   PUT /users/profile
 * @access  Private
 */
exports.updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.userId, req.body);

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user,
  });
});

/**
 * @desc    Delete user account
 * @route   DELETE /users/profile
 * @access  Private
 */
exports.deleteAccount = asyncHandler(async (req, res) => {
  await userService.deleteAccount(req.userId);

  res.clearCookie("token");
  res.status(200).json({
    success: true,
    message: "Account deleted successfully",
  });
});

/**
 * @desc    Get all users (admin)
 * @route   GET /users
 * @access  Private/Admin
 */
exports.getAllUsers = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;

  const result = await userService.getAllUsers({
    page: parseInt(page) || 1,
    limit: parseInt(limit) || 10,
  });

  res.status(200).json({
    success: true,
    ...result,
  });
});
