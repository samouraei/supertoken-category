const { createProxyMiddleware } = require("http-proxy-middleware");
const { sign } = require("jsonwebtoken");
const config = require("../config"); // adjust the path to your config

module.exports = class ProxyService {
  constructor(baseUrl, serviceName) {
    this.proxy = this.createProxy(baseUrl, serviceName);
  }

  createProxy(baseUrl, serviceName) {
    let requestGatewayToken = "";

    if (serviceName) {
      requestGatewayToken = sign(
        { id: serviceName },
        `${config.GATEWAY_JWT_TOKEN}`
      );
    }

    return createProxyMiddleware({
      target: baseUrl,
      changeOrigin: true,
      pathRewrite: { [`^/${serviceName}`]: "" },
      onProxyReq: (proxyReq) => {
        proxyReq.setHeader("Content-Type", "application/json");
        proxyReq.setHeader("Accept", "application/json");
        proxyReq.setHeader("gatewayToken", requestGatewayToken);
      },
    });
  }
};
