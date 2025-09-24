const { config } = require("../config");
const { winstonLogger } = require("../utils/logger");
const amqp = require("amqplib");

const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "profileQueueConnection",
  "debug"
);

async function createConnection() {
  try {
    const connection = await amqp.connect(`${config.RABBITMQ_ENDPOINT}`);
    const channel = await connection.createChannel();
    log.info("✅ Profile server connected to queue successfully...");
    closeConnection(channel, connection);
    return channel;
  } catch (error) {
    log.log("error", "ProfileService createConnection() method error:", error);
    return undefined;
  }
}

function closeConnection(channel, connection) {
  process.once("SIGINT", async () => {
    await channel.close();
    await connection.close();
  });
}

exports.createConnection = createConnection;
