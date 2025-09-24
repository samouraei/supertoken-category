const JWT = require("jsonwebtoken");
const { NotAuthorizedError } = require("../error-handler/error-handler");

const tokens = [
  "auth",
  "seller",
  "gig",
  "search",
  "buyer",
  "message",
  "order",
  "review",
];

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
    const payload = JWT.verify(token, "324524242kk351de2");

    if (!tokens.includes(payload.id)) {
      throw new NotAuthorizedError(
        "Invalid request",
        "verifyGatewayRequest() method: Request payload is invalid3"
      );
    }
  } catch (error) {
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
