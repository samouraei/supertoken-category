const { Health } = require("../controllers/health");
const express = require("express");

class HealthRoutes {
  constructor() {
    this.router = express.Router();
  }

  routes() {
    this.router.get("/gateway-health", Health.health);
    return this.router;
  }
}

exports.healthRoutes = new HealthRoutes();
