const { Get } = require("../controllers/category/get.controller");
const express = require("express");

class CategoryRoutes {
  constructor() {
    this.router = express.Router();
  }

  routes() {
    this.router.get("/category/createcategory", Get.prototype.email);
    return this.router;
  }
}

exports.categoryRoutes = new CategoryRoutes();
