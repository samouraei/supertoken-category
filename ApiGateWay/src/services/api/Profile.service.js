const AxiosService = require("../axios.service");
const { config } = require("../../config");
const ProxyService = require("../Proxy.service");
const { BadRequestError } = require("../../error-handler/error-handler");
let axiosProfileInstance;

class ProfileService {
  constructor() {
    const axiosService = new AxiosService(
      `${config.ProfileService}`,
      "/profile"
    );
    axiosProfileInstance = axiosService.axios;
    const proxyService = new ProxyService(
      `${config.ProfileService}`,
      "profile"
    );
    this.profileProxy = proxyService.proxy;
  }
  getRoutes() {
    // forward everything under /profile to ProfileService
    return { path: "", middleware: this.profileProxy };
  }

  async createCurrentProfileByPhoneOrEmail(
    phoneNumber,
    mail,
    userType,
    supertokenId
  ) {
    const response = await axiosProfileInstance.post("/create_user/auth", {
      phoneNumber,
      mail,
      userType,
      supertokenId,
    });
    return response.data.message;
  }
}

module.exports = new ProfileService();
