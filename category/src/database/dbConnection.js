const { config } = require("../config");
const { Sequelize } = require("sequelize");
const { winstonLogger } = require("../utils/logger");

const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "profileDatabaseServer",
  "debug"
);
class DBClient {
  constructor() {
    // Read connection info from env
    this.sequelize = new Sequelize(
      config.DB_NAME,
      config.DB_USER,
      config.DB_PASS,
      {
        host: config.DB_HOST,
        port: config.DB_PORT,
        dialect: config.DB_DIALECT || "postgres", // or 'mysql' | 'sqlite' | 'mssql'
        logging: false, //true, // disable SQL logging
      }
    );
  }

  async connect() {
    try {
      await this.sequelize.authenticate();
      log.info("✅ Profile  Database connected");
    } catch (err) {
      log.error("❌ Profile  Database connection error:", err);
      throw err;
    }
  }

  getInstance() {
    return this.sequelize;
  }
}

module.exports = new DBClient();
