const profileService = require("../../services/api/Profile.service");
const StatusCodes = require("http-status-codes");
const catchAsync = require("../../error-handler/catchAsync");

exports.Get = class Get {
  static email = catchAsync(async (req, res, next) => {
    const { middleware } = profileService.getRoutes();
    middleware(req, res, next);
  });

  async email_axios(req, res) {
    const response = await profileService.getCurrentProfileByUsername();
    res
      .status(StatusCodes.OK)
      .json({ message: response.data.message, buyer: response.data.buyer });
  }

  //test
  static create_user = catchAsync(async (req, res) => {
    const { phoneNumber, mail, userType } = req.body;
    const response = await profileService.createCurrentProfileByPhoneOrEmail(
      phoneNumber,
      mail,
      userType
    );
    res
      .status(StatusCodes.OK)
      .json({ message: response.data.message, buyer: response.data.buyer });
  });
};
