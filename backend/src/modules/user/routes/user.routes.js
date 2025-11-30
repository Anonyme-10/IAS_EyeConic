const express = require("express");
const userController = require("../controllers/user.controller");
const { authenticate } = require("../../../shared/middleware/auth.middleware");
const { validate } = require("../../../shared/middleware/validate.middleware");
const { updateProfileSchema } = require("../validation/user.validation");

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get("/profile", userController.getProfile);
router.put(
  "/profile",
  validate(updateProfileSchema),
  userController.updateProfile
);
router.delete("/profile", userController.deleteAccount);

// Admin routes (you can add admin middleware here)
router.get("/", userController.getAllUsers);

module.exports = router;
