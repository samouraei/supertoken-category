const { healthRoutes } = require("./routes/health.js");
const { config } = require("./config");
const { profileRoutes } = require("./routes/profile.js");
const { authRoutes } = require("./routes/auth.js");
const { verifyGatewayRequest } = require("./middlewares/gateway-middleware.js");
const BASE_PATH = config.BASE_PATH;

exports.appRoutes = (app) => {
  app.use("", healthRoutes.routes());
  app.use(BASE_PATH, verifyGatewayRequest, profileRoutes.routes());

  app.use(
    BASE_PATH,
    // verifyGatewayRequest,
    authRoutes.routes()
  );
};
