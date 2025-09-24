const profileService = require("../services/api/Profile.service");

let getUser = async (phonenumber, mail, usertype, supertokenId) => {
  let query = {};

  let userProfileData = await profileService.createCurrentProfileByPhoneOrEmail(
    phonenumber,
    mail,
    usertype,
    supertokenId
  );
  console.log("userProfileData: ", userProfileData);
  return userProfileData || null;
};

module.exports = getUser;
