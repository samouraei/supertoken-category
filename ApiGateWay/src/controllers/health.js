const StatusCodes = require("http-status-codes");

exports.Health = new (class Health {
  health(_req, res) {
    res.status(StatusCodes.OK).send("API Gateway service is healthy and OK.");
  }
})();
