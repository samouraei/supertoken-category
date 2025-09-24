const { config } = require("../config");
const { winstonLogger } = require("../utils/logger");
const { createConnection } = require("./connection");

const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "profileServiceProducer",
  "debug"
);

exports.publishDirectMessage = async (
  channel,
  exchangeName,
  routingKey,
  message,
  logMessage
) => {
  try {
    if (!channel) {
      channel = await createConnection();
    }
    await channel.assertExchange(exchangeName, "direct");
    channel.publish(exchangeName, routingKey, Buffer.from(message));
    log.info(logMessage);
  } catch (error) {
    log.log(
      "error",
      "profileService profileServiceProducer publishDirectMessage() method:",
      error
    );
  }
};
