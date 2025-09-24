const amqp = require("amqplib");
const _ = require("lodash");
const uuid = require("uuid");
const EventEmitter = require("events");

/**
 * @var {Promise<MessageBroker>}
 */
let instance;

/**
 * Broker for async messaging
 */
class MessageBroker {
  /**
   * Trigger init connection method
   */
  constructor() {
    this.queues = {};
    this.is_connect = true;
  }

  /**
   * Initialize connection to rabbitMQ
   */
  async init() {
    try {
      this.connection = await amqp.connect(
        process.env.RMQ_PRODUCER_URL || "amqp://localhost"
      );

      this.is_connect = "connect";
      await this.listeners();
      this.channel = await this.connection.createChannel();

      // this.is_connect = "connect";
      // await this.listeners();
      // this.channel = await this.connection.createChannel();

      // //  Declare your queues (durable, DLX, TTL, etc.)
      // await this.channel.assertExchange("orders_exchange", "direct", {
      //   durable: true,
      // });

      // await this.channel.assertQueue("orders_queue", {
      //   durable: true,
      //   deadLetterExchange: "orders_dlx",
      //   messageTtl: 30000, // 30s TTL
      // });

      // await this.channel.assertQueue("orders_dlx", { durable: true });

      // //  Bind queues to exchanges
      // await this.channel.bindQueue("orders_queue", "orders_exchange", "orders");

      return this;
    } catch (error) {
      throw new Error("rabbit cannot connect Order Service");
    }
  }

  listeners = async () => {
    return (
      this.connection.on("error", (err) => {
        this.is_connect = "disconnect";
        console.log("connection to RabbitQM error!--->", this.queues);
      }) &&
      this.connection.on("close", () => {
        this.is_connect = "disconnect";
        console.log("connection to RabbitQM closed!---->", this.queues);
      })
    );
  };

  /**
   * Send message to queue
   * @param {String} queue Queue name
   * @param {Object} msg Message as Buffer
   */
  async send(queue, msg, other) {
    try {
      if (!this.connection) {
        await this.init();
      }
      await this.channel.assertQueue(queue, {
        durable: false,
      });
      return await this.channel.sendToQueue(queue, msg, other);
    } catch (error) {
      console.log("error in send---", error);
    }
  }

  /**
   * @param {String} queue Queue name
   * @param {Function} handler Handler that will be invoked with given message and acknowledge function (msg, ack)
   */
  async subscribeRpc(REPLY_QUEUE, handler) {
    if (!this.connection) {
      await this.init();
    }
    this.channel.responseEmitter = new EventEmitter();
    // this.channel.responseEmitter.setMaxListeners(0);
    this.channel.consume(
      REPLY_QUEUE,
      (msg) => {
        this.channel.responseEmitter.emit(
          msg.properties.correlationId,
          msg.content.toString("utf8")
        );
      },
      { noAck: true }
    );
    return this.channel;
  }

  sendRPCMessage = async (message, REPLY_QUEUE, rpcQueue) =>
    new Promise(async (resolve) => {
      try {
        if (!this.connection) {
          await this.init();
        }
        const correlationId = uuid.v4();
        this.channel.responseEmitter.on(correlationId, resolve);
        this.channel.sendToQueue(
          rpcQueue,
          Buffer.from(
            JSON.stringify({
              ...message,
              id: correlationId,
            })
          ),
          {
            correlationId,
            replyTo: REPLY_QUEUE,
          }
        );
      } catch (error) {
        console.log("---->error", error);
        return error;
        // throw new Error("rabbit in sendeing rpc message...");
      }
    });
  async subscribe(queue, handler) {
    if (!this.connection) {
      await this.init();
    }
    if (this.queues[queue]) {
      const existingHandler = _.find(this.queues[queue], (h) => h === handler);
      if (existingHandler) {
        return () => this.unsubscribe(queue, existingHandler);
      }
      this.queues[queue].push(handler);
      return () => this.unsubscribe(queue, handler);
    }

    await this.channel.assertQueue(queue, {
      autoDelete: false,
      durable: false,
      arguments: {
        "x-message-ttl": 2000,
      },
    });
    this.queues[queue] = [handler];
    // console.log("rabbitMq is set --->: ", this.queues);
    //  console.log("✅ Redis connected");
    this.channel.consume(queue, async (msg) => {
      const ack = _.once(() => this.channel.ack(msg));
      this.queues[queue].forEach((h) => h(msg, ack));
    });
    return () => this.unsubscribe(queue, handler);
  }

  async unsubscribe(queue, handler) {
    _.pull(this.queues[queue], handler);
  }
  isConnect() {
    return this.is_connect;
  }
  clear = async function () {
    instance = null;
  };
}

/**
 * @return {Promise<MessageBroker>}
 */
MessageBroker.getInstance = async function () {
  try {
    if (!instance) {
      const broker = new MessageBroker();
      instance = broker.init();
    }
    return instance;
  } catch (error) {
    console.log("----get instance", error);
  }
};

MessageBroker.clear = async function () {
  instance = null;
};
MessageBroker.isConnect = async function () {
  const broker = new MessageBroker();
  console.log("---broker.isConnect----", broker.isConnect());
};
module.exports = MessageBroker;
