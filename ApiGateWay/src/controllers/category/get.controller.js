const { categoryService } = require("../../services/api/Category.service");
const StatusCodes = require("http-status-codes");

exports.Get = class Get {
  async email(req, res, next) {
    const { middleware } = categoryService.getRoutes();
    middleware(req, res, next);
  }
};
