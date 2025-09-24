const rabbit = require("./rabbitmq");

var v = new Object();
const REPLY_QUEUE = "amq.rabbitmq.reply-to";
v.rabbitConnect = rabbit;
v.rabbitObj = () => {
  rabbit
    .getInstance()
    .then((broker) => {
      broker.subscribe(process.env.RMQ_QGateway, async (msg, ack) => {
        try {
          console.log(msg.content.toString("utf8"));
          let message = JSON.parse(msg.content.toString("utf8"));
          console.log(`[ ${new Date()} ] Message received: ${message}`);

          if (msg !== null && message.pattern.cmd == "pictures") {
            if (message.data.type == "GetUsers") {
              let result = `await getThat(
                message.data.picture,
                message.data.hotel_id
              );`;
              broker.send(
                msg.properties.replyTo,
                Buffer.from(JSON.stringify(result)),
                {
                  correlationId: msg.properties.correlationId,
                }
              );
            }

            ack();
            return;
          }
        } catch (error) {
          console.log("-------error-------.");
          console.log("-------error-------", error);
          if (msg)
            broker.send(
              msg.properties.replyTo,
              Buffer.from(JSON.stringify({ msg: "error" })),
              {
                correlationId: msg.properties.correlationId,
              }
            );
        }
        // ack();
      });

      broker.subscribeRpc(REPLY_QUEUE, async (msg, ack) => {});
    })
    .catch((error) => {
      console.log(
        "Error ========== NOT CONNECT TO RABBITMQ ==========>",
        error
      );
      return error;
    });
};

v.send_data = async function () {
  try {
    let object = await v.rabbitConnect.getInstance();
    object.send(queue, msg, other);
  } catch (error) {
    console.error("error---->" + error.message);
  }
};

v.connect = async function () {
  const intervalID = setInterval(async () => {
    try {
      let msg = await v.rabbitConnect.getInstance();
      clearInterval(intervalID);
      v.is_connect(msg);
      v.rabbitObj();
      console.log("✅ RMQ connected");
    } catch (error) {
      console.error("❌ error---->" + error.message);
      await v.rabbitConnect.clear();
    }
  }, 3000);
};

v.is_connect = async function (msg) {
  const intervalID = setInterval(async () => {
    try {
      let status = await msg.isConnect();
      if (status != "connect") {
        await msg.clear();
        clearInterval(intervalID);
        v.connect();
      }
    } catch (error) {
      console.error("error in is_connect ----" + error);
    }
  }, 3000);
};

v.sendRPCMessage = async (message, rpcQueue) => {
  try {
    let obj = await v.rabbitConnect.getInstance();
    // why here i cant catch the error ?
    return await obj.sendRPCMessage(message, REPLY_QUEUE, rpcQueue);
  } catch (error) {
    console.log("error----?>>", error);
    return error;
  }
};

module.exports = v;
// module.exports = send_data;
