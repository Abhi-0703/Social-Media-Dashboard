const jwt = require("jsonwebtoken");
const { accessSecret, refreshSecret, accessExpire, refreshExpire } = require("../config/jwt");

const generateAccessToken = (id) => {
  return jwt.sign({ id }, accessSecret, { expiresIn: accessExpire });
};

const generateRefreshToken = (id) => {
  return jwt.sign({ id }, refreshSecret, { expiresIn: refreshExpire });
};

module.exports = { generateAccessToken, generateRefreshToken };
