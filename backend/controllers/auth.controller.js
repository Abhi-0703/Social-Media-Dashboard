const { success } = require("../utils/apiResponse");
const { registerUser, loginUser } = require("../services/auth.service");
const { validateRegister, validateLogin } = require("../validations/auth.validation");

exports.register = async (req, res, next) => {
  try {
    validateRegister(req.body);
    const user = await registerUser(req.body);
    success(res, user, "User registered");
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    validateLogin(req.body);
    const { user, accessToken, refreshToken } = await loginUser(
      req.body.email,
      req.body.password
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
    });

    success(res, { user, accessToken }, "Login successful");
  } catch (error) {
    next(error);
  }
};
