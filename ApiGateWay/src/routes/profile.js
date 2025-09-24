const { Get } = require("../controllers/profile/get.controller");
const express = require("express");

class ProfileRoutes {
  constructor() {
    this.router = express.Router();
  }

  routes() {
    this.router.get("/profile/:id", Get.email);

    //test
    this.router.post("/profile/createuser", Get.create_user);
    return this.router;
  }
}

exports.profileRoutes = new ProfileRoutes();
