const UserRoles = require("supertokens-node/recipe/userroles");

let check_auth = async (req, type, permissions) => {
  try {
    let userId = req.session.getUserId();
    let accessTokenPayload = req.session.getAccessTokenPayload();
    let permision = [];

    const roles = (await UserRoles.getRolesForUser("public", userId)).roles;
    permision = [];
    let is_pass = false;

    if (type == "admin") {
      roles.forEach(async (role, index) => {
        permision.push(UserRoles.getPermissionsForRole(role));
      });
      result = await Promise.all(permision);
      result.forEach((permissionAll) => {
        permissions.forEach((permission) => {
          if (!is_pass)
            if (permissionAll.permissions.find((item) => item == permission))
              is_pass = true;
        });
      });
    } else if (type == "user") {
      permissions.forEach((permission) => {
        if (!is_pass) is_pass = roles.includes(permission);
      });
    }

    console.log("is_pass ============>>>", is_pass);
    accessTokenPayload;
    if (is_pass) {
      //show user id and type (user or b2bUser)
      req.user = {
        type: accessTokenPayload.type,
        id: accessTokenPayload.user_id,
      };
    }
    return is_pass;
  } catch (error) {
    console.log("--------------", error);
    throw new Error("internal_error");
  }
};

module.exports = check_auth;
