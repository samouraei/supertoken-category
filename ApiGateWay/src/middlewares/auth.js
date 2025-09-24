const check_auth = require(`../auth/authForSuperToken.js`);
const {
  verifySession,
} = require("supertokens-node/recipe/session/framework/express");

async function checkloginUser(req, res, next) {
  return await isloginUser(req, res, next, ["loundry", "user"]);
}
const isloginUser = async (req, res, next, permissions) => {
  try {
    let is_pass = await check_auth(req, "user", permissions);
    if (!is_pass) return message("error", "errors_block", req, res);
    next();
  } catch (error) {
    return message("error", "internal_error", req, res);
  }
};
module.exports = checkloginUser;
