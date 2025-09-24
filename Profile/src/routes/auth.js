const { auth } = require("../controllers/auth.controller.js");
const express = require("express");
const {
  validateGetProfile,
  validateUpdateProfile,
} = require("../middlewares/validators/profile.validator.js");
const validate = require("../middlewares/validate.js");

class AuthRoutes {
  constructor() {
    this.router = express.Router();
  }

  routes() {
    this.router.post(
      "/auth/create_user",
      // validateGetProfile, validate,
      auth.createUser
    );
    return this.router;
  }
}

exports.authRoutes = new AuthRoutes();
