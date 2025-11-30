const { authenticate, optionalAuth } = require("./auth.middleware");
const { validate, validateQuery } = require("./validate.middleware");
const { errorHandler, notFoundHandler } = require("./error.middleware");

module.exports = {
  authenticate,
  optionalAuth,
  validate,
  validateQuery,
  errorHandler,
  notFoundHandler,
};
