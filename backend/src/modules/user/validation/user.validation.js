const Joi = require("joi");

const updateProfileSchema = Joi.object({
  username: Joi.string().min(2).max(50).messages({
    "string.min": "Username must be at least 2 characters",
    "string.max": "Username cannot exceed 50 characters",
  }),
  avatar: Joi.string().uri().messages({
    "string.uri": "Avatar must be a valid URL",
  }),
})
  .min(1)
  .messages({
    "object.min": "At least one field is required to update",
  });

module.exports = {
  updateProfileSchema,
};
