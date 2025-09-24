const { healthRoutes } = require("./routes/health.js");
const express = require("express");
const { profileRoutes } = require("./routes/profile.js");
const { categoryRoutes } = require("./routes/category");
const {
  verifySession,
} = require("supertokens-node/recipe/session/framework/express");
const checkloginUser = require("./middlewares/auth.js");
const { config } = require("./config");
//go to the env
const BASE_PATH = config.BASE_PATH;

exports.appRoutes = (app) => {
  app.use("", healthRoutes.routes());
  app.use(
    BASE_PATH,
    // verifySession(),checkloginUser,
    profileRoutes.routes()
  );
  app.use(
    BASE_PATH,
    // verifySession(),checkloginUser,
    categoryRoutes.routes()
  );
};
