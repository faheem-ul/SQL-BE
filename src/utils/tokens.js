const jwt = require("jsonwebtoken");
const generateAccessToken = (user) => {
  try {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        username: user.username,
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
      },
    );
  } catch (error) {
    throw new Error("Error generating access token");
  }
};

const generateRefreshToken = (user) => {
  try {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        username: user.username,
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
      },
    );
  } catch (error) {
    throw new Error("Error generating refresh token");
  }
};

module.exports = { generateAccessToken, generateRefreshToken };
