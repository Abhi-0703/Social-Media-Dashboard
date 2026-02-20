const validator = require("validator");

const validateRegister = ({ username, email, password }) => {
  if (!username || !email || !password)
    throw new Error("All fields are required");

  if (!validator.isEmail(email))
    throw new Error("Invalid email");

  if (password.length < 6)
    throw new Error("Password must be at least 6 characters");
};

const validateLogin = ({ email, password }) => {
  if (!email || !password)
    throw new Error("Email and password required");

  if (!validator.isEmail(email))
    throw new Error("Invalid email");
};

module.exports = { validateRegister, validateLogin };
