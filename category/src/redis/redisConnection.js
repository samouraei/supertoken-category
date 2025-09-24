const { createClient } = require("redis");
const { config } = require("../config");
const { winstonLogger } = require("../utils/logger");

const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "authDatabaseServer",
  "debug"
);
class RedisClient {
  constructor() {
    this.client = createClient({
      url: config.REDIS_URL,
    });
    this.client.on("error", (err) => {
      log.error("Redis error:", err);
    });
  }

  async connect() {
    if (!this.client.isOpen) {
      try {
        await this.client.connect();
        log.info(
          `✅ ProfileService Redis Connection: ${await this.client.ping()}`
        );
      } catch (error) {
        log.log("error", "ProfileService redisConnect() method error:", error);
      }
    }
  }

  getInstance() {
    return this.client;
  }
}

module.exports = new RedisClient();
