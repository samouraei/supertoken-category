const Profile = require("../models/User");
const dbClient = require("../database/dbConnection");
const {
  InternalServerError,
  BadRequestError,
} = require("../error-handler/error-handler");
const redis = require("../redis/redisConnection.js").getInstance();
const { config } = require("../config");
const { winstonLogger } = require("../utils/logger");
const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "ProfileServer",
  "debug"
);
exports.getProfileById = async (id) => {
  try {
    return await Profile.findByPk(id);
  } catch (error) {
    throw new InternalServerError(
      error.message,
      "profile.service getProfileById() "
    );
  }
};

exports.getProfileRaw = async (id) => {
  try {
    const [results, metadata] = await dbClient
      .getInstance()
      .query(
        "SELECT id,fname,lname,cellphone,mail,created_at,country,birthday FROM users WHERE id = :id",
        {
          replacements: { id },
          type: dbClient.getInstance().QueryTypes.SELECT,
        }
      );
    return results;
  } catch (error) {
    throw new InternalServerError(
      error.message,
      "profile.service getProfileRaw "
    );
  }
};

exports.updateProfile = async (
  id,
  { fname, lname, phonenumber: cellphone, mail, birthday, otpUser }
) => {
  try {
    console.log(fname, lname, cellphone, mail, birthday, otpUser);
    const profile = await Profile.findByPk(id);
    if (!profile) return null;

    let key = cellphone ? `otp_${id}_${cellphone}` : `otp_${id}_${mail}`;
    let otpValue = JSON.parse(await redis.get(key));
    console.log(key, otpValue, otpUser, otpUser != otpValue);

    if (!otpValue || otpUser != otpValue.otp) return "worong otp";
    await redis.del(key);

    let x = mail ?? profile.mail;
    console.log(profile.mail, x, profile.cellphone);

    profile.fname = fname ?? profile.fname;
    profile.lname = lname ?? profile.lname;
    profile.birthday = new Date(birthday) ?? profile.birthday;
    profile.mail = mail ?? profile.mail;
    // cellphone?
    profile.cellphone = cellphone?.slice(3) ?? profile.cellphone;
    // :
    console.log(profile.mail, profile.cellphone);

    await profile.save();
    return profile;
  } catch (error) {
    log.log("error", "profile services : ", error);
    throw new InternalServerError(
      error.message,
      "profile.service updateProfile() "
    );
  }
};

exports.createOtp = async (cellphone, mail, id) => {
  try {
    console.log(id, cellphone);
    const user = await Profile.findOne({
      attributes: ["id", "status", "cellphone", "mail"],
      where: {
        ...(cellphone ? { cellphone: cellphone.slice(3) } : { mail }),
        type: "user",
      },
    });

    console.log(user);
    if (user) return false;

    let randomValue = { otp: createRandonCode(5), count: 3 };
    let key = cellphone ? `otp_${id}_${cellphone}` : `otp_${id}_${mail}`;
    randomValue.type = cellphone ? "cellphone" : "mail";

    console.log(key, randomValue);
    await redis.setEx(key, 120, JSON.stringify(randomValue));
    return randomValue.otp;
  } catch (error) {
    console.log(error);
    throw new InternalServerError(
      error.message,
      "getUserByInfo.service createOtp() "
    );
  }
};

let createRandonCode = (length) => {
  let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    x = 0,
    random = "";
  do {
    x = 0;
    random = "";
    while (x < length) {
      random += arr[Math.floor(Math.random() * 10)].toString();
      x++;
    }
  } while (random[0] == 0);
  return random;
};
