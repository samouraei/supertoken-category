const { InternalServerError } = require("../error-handler/error-handler.js");
const User = require("../models/User.js");
const { config } = require("../config");
const { winstonLogger } = require("../utils/logger");
const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "ProfileServer",
  "debug"
);
class GetUserInfo {
  checkUser = async (phonenumber, mail, userType, supertokenId, country) => {
    console.log(phonenumber, mail, userType, supertokenId, country);
    let user = "";

    user = await User.findOne({
      attributes: ["id", "status"], // SELECT id, status
      where: {
        ...(phonenumber ? { cellphone: phonenumber } : { mail }),
        type: userType,
      },
    });

    console.log("user ", user);

    if (!user) {
      return await this.createUser(
        phonenumber,
        mail,
        userType,
        supertokenId,
        country
      );
      //  throw new Error("User not found or invalid");
    }
    if (user.status != "active") return null;
    else return user.id;
  };

  createUser = async (phonenumber, mail, userType, supertoken_id, country) => {
    try {
      const newUser = await User.create({
        type_user: userType,
        status: "active",
        cellphone: phonenumber,
        mail: mail,
        country: country || "",
        supertoken_id,
      });
      if (!newUser) return null;
      return newUser.id;
    } catch (error) {
      console.log(error);
      return null;
    }
  };
}

module.exports = new GetUserInfo();
