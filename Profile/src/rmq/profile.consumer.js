const { config } = require("../config");
const { winstonLogger } = require("../utils/logger");
const { createConnection } = require("./connection");

// import { updateProfileReview } from "../services/Axios.service";

const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "profileServiceConsumer",
  "debug"
);

exports.consumerReviewFanoutMessages = async (channel) => {
  try {
    if (!channel) {
      channel = await createConnection();
    }
    const exchangeName = "jobber-review";
    const queueName = "profile-review-queue";
    await channel.assertExchange(exchangeName, "fanout");
    const jobberQueue = await channel.assertQueue(queueName, {
      durable: true,
      autoDelete: false,
    });
    await channel.bindQueue(jobberQueue.queue, exchangeName, "");
    channel.consume(jobberQueue.queue, async (msg) => {
      // await updateProfileReview(JSON.parse(msg.content.toString()));
      channel.ack(msg);
    });
  } catch (error) {
    log.log(
      "error",
      "ProfileService comsumer consumerReviewFanoutMessages() method : ",
      error
    );
  }
};
