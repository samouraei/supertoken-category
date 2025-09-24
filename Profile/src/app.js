const { config } = require("./config");
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const xss = require("xss-clean");
const { appRoutes } = require("./routes");
const { limiter } = require("./utils/rateLimit");
const Logger = require("winston");
const { createConnection } = require("./rmq/connection");
const { consumerReviewFanoutMessages } = require("./rmq/profile.consumer");
const { verify } = require("jsonwebtoken");
const http = require("http");
const lastHamdler = require("./error-handler/last-hamdler");
const StatusCodes = require("http-status-codes");
const { errorHandler } = require("supertokens-node/framework/express");
const compression = require("compression");
const { winstonLogger } = require("./utils/logger");
const RedisClient = require("./redis/redisConnection");
const DBClient = require("./database/dbConnection");
const { checkConnection } = require("./elasticsearch");
const { CustomError } = require("./error-handler/error-handler");
const SERVER_PORT = config.PORT || 8000;
const DEFAULT_ERROR_CODE = 500;
const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "ProfileServer",
  "debug"
);

// export let socketIO;

exports.GatewayServer = class GatewayServer {
  constructor(app) {
    this.app = app;
  }

  start() {
    this.app.use((req, res, next) => {
      console.log('"Headers", req.headers');
      console.log("Headers", req.headers);
      next();
    });
    this.securityMiddleware(this.app);
    this.standardMiddleware(this.app);
    this.routesMiddleware(this.app);
    this.rmqInit(this.app);
    this.connectionDBAndRedis();
    this.startElasticSearch();
    this.errorHandler(this.app);
    this.startServer(this.app);
  }

  async rmqInit(app) {
    let orderChannel = await createConnection();
    await consumerReviewFanoutMessages(orderChannel);
  }

  async connectionDBAndRedis() {
    await RedisClient.connect();
    await DBClient.connect();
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
    // app.use((req, res, next) => {
    //   if (req.headers.authorization) {
    //     console.log(req.headers.authorization);
    //     const token = req.headers.authorization.split(" ")[1];
    //     console.log(token);
    //     const payload = verify(token, config.JWT_TOKEN);
    //     req.currentUser = payload;
    //   }
    //   next();
    // });
  }

  routesMiddleware(app) {
    appRoutes(app);
  }
  startElasticSearch = () => {
    // checkConnection();
  };

  errorHandler(app) {
    app.use((req, res) => {
      const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;
      log.log("error", `${fullUrl} endpoint does not exist.`, "");
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ message: "The endpoint called does not exist." });
    });

    app.use((error, _req, res, next) => {
      if (error instanceof CustomError) {
        log.log("error", `GatewayService ${error.comingFrom}:`, error);
        return res.status(error.statusCode).json(error.serializeErrors());
      }
      if (error instanceof SyntaxError && "body" in error) {
        return res.status(StatusCodes.BAD_REQUEST).json({
          message: "Invalid JSON format",
          statusCode: StatusCodes.BAD_REQUEST,
          status: "error",
        });
      }
      next(error);
    });

    app.use(lastHamdler);
  }

  async startServer(app) {
    try {
      const httpServer = new http.Server(app);
      // const socketIO = await this.createSocketIO(httpServer);
      this.startHttpServer(httpServer);
      // this.socketIOConnections(socketIO);
    } catch (error) {
      log.log("error", "ProfileService startServer() error method:", error);
    }
  }

  async startHttpServer(httpServer) {
    try {
      log.info(`✅ Profile server has started with process id ${process.pid}`);
      httpServer.listen(SERVER_PORT, () => {
        log.info(`✅ Profile server running on port ${SERVER_PORT}`);
      });
    } catch (error) {
      log.log("error", "ProfileService startServer() error method:", error);
    }
  }
};
