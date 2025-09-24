const JWT = require("jsonwebtoken");
const { NotAuthorizedError } = require("../error-handler/error-handler");
const { config } = require("../config");

const tokens = ["auth", "profile", "message", "order", "category", "gateway"];

function verifyGatewayRequest(req, _res, next) {
  if (!req.headers?.gatewaytoken) {
    throw new NotAuthorizedError(
      "Invalid request",
      "verifyGatewayRequest() method: Request not coming from api gateway1"
    );
  }

  const token = req.headers.gatewaytoken;
  if (!token) {
    throw new NotAuthorizedError(
      "Invalid request",
      "verifyGatewayRequest() method: Request not coming from api gateway2"
    );
  }

  try {
    const payload = JWT.verify(token, config.JWT_TOKEN);
    console.log(" payload ", payload);
    if (!tokens.includes(payload.id)) {
      throw new NotAuthorizedError(
        "Invalid request3",
        "verifyGatewayRequest() method: Request payload is invalid3"
      );
    }
  } catch (error) {
    console.log(" payload ", error);
    throw new NotAuthorizedError(
      "Invalid request",
      "verifyGatewayRequest() method: Request not coming from api gateway4"
    );
  }

  next();
}

module.exports = {
  verifyGatewayRequest,
};
