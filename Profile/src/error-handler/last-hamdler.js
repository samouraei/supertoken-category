const StatusCodes = require("http-status-codes");
const { config } = require("../config");
const { winstonLogger } = require("../utils/logger");
const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "apiGatewayServer",
  "debug"
);

module.exports = (err, req, res, _next) => {
  log.log("error", "Unexpected error:", err);
  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    message: "Something went wrong and not catch.",
    statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    status: "error",
  });
};
