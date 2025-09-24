const AxiosService = require("../axios.service");
const { config } = require("../../config");
const ProxyService = require("../Proxy.service");

//make it for logs
let axiosProfileInstance;
class CategoryService {
  constructor() {
    const proxyService = new ProxyService(
      `${config.CategoryService}`,
      "category"
    );
    this.categoryProxy = proxyService.proxy;
  }
  getRoutes() {
    // forward everything under /category to categoryService
    return { path: "", middleware: this.categoryProxy };
  }
}

exports.categoryService = new CategoryService();
