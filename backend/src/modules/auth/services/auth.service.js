const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../../shared/models/User");
const mailService = require("../../../shared/services/mail.service");
const { AppError } = require("../../../shared/utils/errors");

class AuthService {
  /**
   * Generate JWT token
   * @param {string} userId - User ID
   * @param {string} email - User email (optional)
   * @param {string} expiresIn - Token expiration time
   * @returns {string} JWT token
   */
  generateToken(userId, email = null, expiresIn = "1d") {
    const payload = { id: userId };
    if (email) payload.email = email;
    return jwt.sign(payload, process.env.JWT, { expiresIn });
  }

  /**
   * Verify JWT token
   * @param {string} token - JWT token
   * @returns {Object} Decoded token payload
   */
  verifyToken(token) {
    return jwt.verify(token, process.env.JWT);
  }

  /**
   * Hash password
   * @param {string} password - Plain text password
   * @returns {Promise<string>} Hashed password
   */
  async hashPassword(password) {
    return bcrypt.hash(password, 10);
  }

  /**
   * Compare password with hash
   * @param {string} password - Plain text password
   * @param {string} hash - Hashed password
   * @returns {Promise<boolean>}
   */
  async comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
  }

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<{user: Object, token: string}>}
   */
  async login(email, password) {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new AppError("User not found", 400);
    }

    const isMatch = await this.comparePassword(password, user.password);
    if (!isMatch) {
      throw new AppError("Password is incorrect", 400);
    }

    const token = this.generateToken(user._id);
    return { user, token };
  }

  /**
   * Register new user
   * @param {Object} userData - User data
   * @returns {Promise<{user: Object, token: string}>}
   */
  async register({ username, email, password }) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError("User already exists", 400);
    }

    const hashedPassword = await this.hashPassword(password);
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();
    const token = this.generateToken(savedUser._id);
    return { user: savedUser, token };
  }

  /**
   * Generate and send password reset code
   * @param {string} email - User email
   * @returns {Promise<void>}
   */
  async forgotPassword(email) {
    const user = await User.findOne({ email });
    if (!user) {
      throw new AppError("User not found", 400);
    }

    if (!mailService.isReady()) {
      throw new AppError("Email service not configured", 500);
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    user.code = code;
    user.expires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    await mailService.sendPasswordResetCode(user.email, code);
  }

  /**
   * Reset user password
   * @param {string} email - User email
   * @param {string} code - Reset code
   * @param {string} newPassword - New password
   * @returns {Promise<void>}
   */
  async resetPassword(email, code, newPassword) {
    const user = await User.findOne({ email });
    if (!user) {
      throw new AppError("User not found", 400);
    }

    if (user.code !== code || Date.now() > user.expires) {
      throw new AppError("Invalid or expired code", 400);
    }

    user.password = await this.hashPassword(newPassword);
    user.code = null;
    user.expires = null;
    await user.save();
  }

  /**
   * Handle Google OAuth callback
   * @param {Object} profile - Google profile
   * @returns {Promise<Object>} User object
   */
  async handleGoogleAuth(profile) {
    let user = await User.findOne({ googleId: profile.id });

    if (user) {
      if (!user.isLoggedIn) {
        user.isLoggedIn = true;
        await user.save();
      }
    } else {
      user = await User.create({
        googleId: profile.id,
        username: profile.displayName,
        email: profile.emails?.[0]?.value || "",
        avatar: profile.photos?.[0]?.value || "",
        isLoggedIn: true,
        isVerified: true,
      });
    }

    return user;
  }
}

module.exports = new AuthService();
