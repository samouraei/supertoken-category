const StatusCodes = require("http-status-codes");

exports.Health = new (class Health {
  health(_req, res) {
    res.status(StatusCodes.OK).send("Profile service is healthy and OK.");
  }
})();
