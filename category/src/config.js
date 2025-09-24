const dotenv = require("dotenv");
dotenv.config({ path: "./.env.dev" });

if (process.env.ENABLE_APM === "1") {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require("elastic-apm-node").start({
    serviceName: "jobber-gateway",
    serverUrl: process.env.ELASTIC_APM_SERVER_URL,
    secretToken: process.env.ELASTIC_APM_SECRET_TOKEN,
    environment: process.env.NODE_ENV,
    active: true,
    captureBody: "all",
    errorOnAbortedRequests: true,
    captureErrorLogStackTraces: "always",
  });
}

class Config {
  constructor() {
    this.PORT = process.env.PORT || "";
    this.NODE_ENV = process.env.NODE_ENV || "";
    this.REDIS_URL = process.env.REDIS_URL || "";
    this.CategoryService = process.env.CategoryService || "";
    this.ProfileService = process.env.ProfileService || "";
    this.SuperTokens_APP_NAME = process.env.SuperTokens_APP_NAME || "";
    this.SuperTokens_CONNECTION_URL =
      process.env.SuperTokens_CONNECTION_URL || "";
    this.SESSION_MANAGEMENT_API_KEY =
      process.env.SESSION_MANAGEMENT_API_KEY || "";
    this.SuperTokens_WEBSITE_DOMAIN =
      process.env.SuperTokens_WEBSITE_DOMAIN || "";
    this.SuperTokens_API_DOMAIN = process.env.SuperTokens_API_DOMAIN || "";
    this.SuperTokens_API_BASE_PATH =
      process.env.SuperTokens_API_BASE_PATH || "";
    this.SuperTokens_WEBSITE_BASE_PATH =
      process.env.SuperTokens_WEBSITE_BASE_PATH || "";

    this.RMQ_QProfile = process.env.RMQ_QProfile || "";
    this.RMQ_QGateway = process.env.RMQ_QGateway || "";
    this.RMQ_PRODUCER_URL = process.env.RMQ_PRODUCER_URL || "";
    this.RMQ_PRODUCER_QUEUE_DURABLE =
      process.env.RMQ_PRODUCER_QUEUE_DURABLE || "";
    this.RABBITMQ_ENDPOINT = process.env.RABBITMQ_EjNDPOINT || "";

    this.JWT_TOKEN = process.env.JWT_TOKEN || "";
    this.ELASTIC_SEARCH_URL = process.env.ELASTIC_SEARCH_URL || "";

    this.DB_NAME = process.env.DB_NAME || "";
    this.DB_USER = process.env.DB_USER || "";
    this.DB_PASS = process.env.DB_PASS || "";
    this.DB_HOST = process.env.DB_HOST || "";
    this.DB_PORT = process.env.DB_PORT || "";
    this.DB_DIALECT = process.env.DB_DIALECT || "";
    this.BASE_PATH = process.env.BASE_PATH || "";
  }
}

exports.config = new Config();
