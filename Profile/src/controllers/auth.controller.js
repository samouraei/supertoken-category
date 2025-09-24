const { message } = require("../config/messages_user.js");
const StatusCodes = require("http-status-codes");
const catchAsync = require("../error-handler/catchAsync.js");
const getUserInfo = require("../services/getUserByInfo.service.js");
const { BadRequestError } = require("../error-handler/error-handler.js");

exports.auth = class Auth {
  static createUser = catchAsync(async (req, res) => {
    const { phoneNumber, mail, userType, supertokenId, country } = req.body;
    const profile = await getUserInfo.checkUser(
      phoneNumber,
      mail,
      userType,
      supertokenId,
      country
    );
    return res.status(StatusCodes.OK).json({ message: profile });
  });
};
