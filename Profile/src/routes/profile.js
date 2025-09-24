const { Profile } = require("../controllers/profile.controller.js");
const express = require("express");
const {
  validateGetProfile,
  validateUpdateProfile,
} = require("../middlewares/validators/profile.validator");
const validate = require("../middlewares/validate");

class ProfileRoutes {
  constructor() {
    this.router = express.Router();
  }

  routes() {
    this.router.put(
      "/",
      validateUpdateProfile,
      validate,
      Profile.updateProfile
    );

    this.router.get(
      "/",
      // validateGetProfile, validate,
      Profile.getProfile
    );
    this.router.post(
      "/otp/",
      // validateGetProfile, validate,
      Profile.createOtp
    );

    return this.router;
  }
}

exports.profileRoutes = new ProfileRoutes();
