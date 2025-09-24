const { config } = require("./config");
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const xss = require("xss-clean");
const { appRoutes } = require("./routes");
const { init } = require("./auth/init_supertoken");
const { limiter } = require("./utils/rateLimit");
const Logger = require("winston");
const http = require("http");
const { errorHandler } = require("supertokens-node/framework/express");
const compression = require("compression");
const { winstonLogger } = require("./utils/logger");
const RedisClient = require("./redis/redisConnection");
// const DBClient = require("./database/dbConnection");
const axios = require("axios");
const { CustomError } = require("./error-handler/error-handler");
const SERVER_PORT = config.PORT || 8000;
const DEFAULT_ERROR_CODE = 500;
const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "apiGatewayServer",
  "debug"
);

// export let socketIO;

exports.GatewayServer = class GatewayServer {
  constructor(app) {
    this.app = app;
  }

  start() {
    this.superTokenInit(this.app);
    this.securityMiddleware(this.app);
    this.standardMiddleware(this.app);
    this.routesMiddleware(this.app);
    this.rmqInit(this.app);
    this.connectionDBAndRedis();
    this.errorHandler(this.app);
    this.startServer(this.app);
  }

  superTokenInit(app) {
    init(app);
  }

  rmqInit(app) {
    // Connect to rabitmq
    // let { connect } = require("./rmq/rabbitmqRouter");
    // connect();
  }

  async connectionDBAndRedis() {
    await RedisClient.connect();
  }

  standardMiddleware(app) {
    app.use(compression());
    app.use(express.json({ limit: "10kb" }));
    app.use(express.urlencoded({ extended: true, limit: "20kb" }));
  }

  securityMiddleware(app) {
    app.use(helmet());
    if (config.NODE_ENV === "development") {
      app.use(morgan("dev"));
    }
    limiter(app);
    app.use(xss());
  }

  routesMiddleware(app) {
    appRoutes(app);
  }

  errorHandler(app) {
    app.use("*", (req, res, next) => {
      const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;
      log.log("error", `${fullUrl} endpoint does not exist.`, "");
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ message: "The endpoint called does not exist." });
      next();
    });

    app.use((error, _req, res, next) => {
      if (error instanceof CustomError) {
        log.log("error", `GatewayService ${error.comingFrom}:`, error);
        res.status(error.statusCode).json(error.serializeErrors());
      }

      if (axios.isAxiosError(error)) {
        log.log(
          "error",
          `GatewayService Axios Error - ${error?.response?.data?.comingFrom}:`,
          error
        );
        res
          .status(error?.response?.data?.statusCode ?? DEFAULT_ERROR_CODE)
          .json({
            message: error?.response?.data?.message ?? "Error occurred.",
          });
      }

      next();
    });

    //supertokens error handler
    app.use(errorHandler());
  }

  async startServer(app) {
    try {
      const httpServer = new http.Server(app);
      // const socketIO = await this.createSocketIO(httpServer);
      this.startHttpServer(httpServer);
      // this.socketIOConnections(socketIO);
    } catch (error) {
      log.log("error", "GatewayService startServer() error method:", error);
    }
  }

  async startHttpServer(httpServer) {
    try {
      log.info(`✅ Gateway server has started with process id ${process.pid}`);
      httpServer.listen(SERVER_PORT, () => {
        log.info(`✅ Gateway server running on port ${SERVER_PORT}`);
      });
    } catch (error) {
      log.log("error", "GatewayService startServer() error method:", error);
    }
  }
};
