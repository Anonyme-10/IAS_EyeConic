const {
  AppError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  ValidationError,
} = require("./errors");
const { asyncHandler } = require("./asyncHandler");
const {
  cookieOptions,
  corsOrigins,
  pagination,
  jwtExpiration,
} = require("./constants");

module.exports = {
  // Errors
  AppError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  ValidationError,

  // Handlers
  asyncHandler,

  // Constants
  cookieOptions,
  corsOrigins,
  pagination,
  jwtExpiration,
};
