/**
 * Cookie configuration options
 */
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000, // 24 hours
};

/**
 * CORS allowed origins
 */
const corsOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  "http://127.0.0.1:5174",
  process.env.CLIENT_URL,
].filter(Boolean);

/**
 * Pagination defaults
 */
const pagination = {
  defaultPage: 1,
  defaultLimit: 10,
  maxLimit: 100,
};

/**
 * JWT expiration times
 */
const jwtExpiration = {
  accessToken: "1d",
  refreshToken: "7d",
  passwordReset: "10m",
};

module.exports = {
  cookieOptions,
  corsOrigins,
  pagination,
  jwtExpiration,
};
