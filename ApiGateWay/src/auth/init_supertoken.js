const {
  middleware,
  errorHandler,
} = require("supertokens-node/framework/express");
const init = require("./Supertoken");
const cors = require("cors");

exports.init = (app) => {
  init();
  app.use(middleware());

  app.use(
    cors({
      origin: "http://localhost:8000", // Replace with your frontend port
    })
  );
};
