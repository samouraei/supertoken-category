const { healthRoutes } = require("./routes/health.js");
const { config } = require("./config");
const categoryRoutes = require("./routes/categoryRoutes.js");
const { verifyGatewayRequest } = require("./middlewares/gateway-middleware.js");
const BASE_PATH = config.BASE_PATH;

exports.appRoutes = (app) => {
  app.use("", healthRoutes.routes());
  app.use(
    BASE_PATH,
    // verifyGatewayRequest,
    categoryRoutes
  );

  // app.use(
  //   BASE_PATH,
  //   // verifyGatewayRequest,
  //   authRoutes.routes()
  // );
};
