const { param, body } = require("express-validator");

exports.validateGetProfile = [
  param("id").isInt().withMessage("ID must be an integer"),
];

exports.validateUpdateProfile = [
  // param("id").isInt().withMessage("ID must be an integer"),

  body("fname")
    .optional()
    .isString()
    .withMessage("First name must be a string")
    .notEmpty()
    .withMessage("First name cannot be empty"),

  body("lname")
    .optional()
    .isString()
    .withMessage("Last name must be a string")
    .notEmpty()
    .withMessage("Last name cannot be empty"),

  body("birthday")
    .optional()
    .exists()
    .not()
    .isEmpty()
    .withMessage("birthday cannot be empty")
    .isDate()
    .toDate()
    .withMessage("birthday format is invalid"),

  body().custom((value) => {
    // if (!value.email && !value.phone) {
    //   throw new Error("Either email or phone is required");
    // }
    if (value.mail && value.phonenumber) {
      throw new Error("You cannot provide both email and phone");
    }
    return true;
  }),

  body("email").optional().isEmail().withMessage("Must be a valid email"),

  body("phonenumber")
    .optional()
    .matches(/^\+[1-9]\d{6,14}$/)
    .withMessage(
      "Phonenumber number must be valid and in E.164 format, e.g. +123456789"
    ),

  body("otp")
    .isLength({ min: 5, max: 5 })
    .withMessage("OTP must be exactly 5 digits")
    .isNumeric()
    .withMessage("OTP must contain only numbers"),
];
