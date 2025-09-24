const { GatewayServer } = require("./app");
const express = require("express");
class Application {
  start() {
    const app = express();
    const server = new GatewayServer(app);
    server.start();
  }
}
new Application().start();
