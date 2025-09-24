const { Json } = require("sequelize/lib/utils");
const {
  msgList,
  message,
  errors,
  success,
} = require("../config/messages_user");
const catchAsync = require("../error-handler/catchAsync.js");
const {
  NotFoundError,
  BadRequestError,
} = require("../error-handler/error-handler.js");
const {
  getProfileById,
  getProfileRaw,
  updateProfile,
  createOtp,
} = require("../services/profile.service.js");

exports.Profile = class Profile {
  static getProfile = catchAsync(async (req, res) => {
    const { id } = JSON.parse(req.headers["x-user-id"]);
    // const profile = await getProfileById(id);
    const profile = await getProfileRaw(id);

    if (!profile)
      throw new NotFoundError(
        errors.not_found.msg,
        "profile.controller getProfileRaw()"
      );
    return message("custom", { messages: profile }, res);
  });

  static updateProfile = catchAsync(async (req, res) => {
    if (!req.headers["x-user-id"]) {
      throw new BadRequestError(
        errors.not_found_id.msg,
        "profile.controller updateProfile() "
      );
    }
    const { id } = JSON.parse(req.headers["x-user-id"]);
    const { fname, lname, mail, birthday, otp, phonenumber } = req.body;
    console.log(fname, lname, mail, birthday, otp, phonenumber);

    const updated = await updateProfile(id, {
      fname,
      lname,
      phonenumber,
      mail,
      birthday,
      otpUser: otp,
    });

    if (!updated)
      throw new NotFoundError(
        errors.not_found.msg,
        "profile.controller updateProfile() "
      );
    else if (updated === "worong otp")
      throw new BadRequestError(
        "otp not valid.",
        "profile service updateProfile()"
      );
    return message("custom", { messages: updated }, res);
  });

  static createOtp = catchAsync(async (req, res) => {
    const { id } = JSON.parse(req.headers["x-user-id"]);
    const { phonenumber, mail } = req.body;
    const randomKey = await createOtp(phonenumber, mail, id);
    if (!randomKey)
      throw new BadRequestError("user exists.", "auth.controller  createOtp()");
    return message("custom", { messages: randomKey }, res);
  });

  static verification = catchAsync(async (req, res, next) => {
    // return message('custom_message',{  msg: "Done", token, status: 200 },req,res)
    // // return message('success','register_steptwo',req,res)
  });
};
