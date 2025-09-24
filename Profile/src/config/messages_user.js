const StatusCodes = require("http-status-codes");
const { InternalServerError } = require("../error-handler/error-handler");

const errors = {
  errors_block: {
    msg: "user not access",
    status: StatusCodes.Forbidden,
  },
  not_found: {
    msg: "Profile not found",
    status: StatusCodes.NOT_FOUND,
  },
  not_found_id: {
    msg: "not found id ",
    status: StatusCodes.NOT_FOUND,
  },
  server_error: {
    msg: "Server error",
    status: StatusCodes.INTERNAL_SERVER_ERROR,
  },
};

const success = {
  register_step_one: {
    msg: "Done",
    status: StatusCodes.OK,
    time: 120,
    is_success: true,
  },
};

res_data = (data) => {
  let obj = {},
    keyss = Object.keys(data);
  Object.keys(data).map((item) => {
    if (item != "status") obj[item] = data[item];
  });

  return obj;
};
message = (type, msg, res) => {
  try {
    if (type === "success") {
      return res
        .status(suc_messages[msg].status)
        .json(res_data(suc_messages[msg]));
    } else if (type === "custom") {
      let status = msg.status || StatusCodes.OK;
      return res.status(status).json(res_data(msg));
    } else {
      throw new InternalServerError("not_find_any_status", "message function");
    }
  } catch (err) {
    throw new InternalServerError(
      err.message || "not any defined error",
      "messages_user function"
    );
  }
};

exports.message = message;
exports.success = success;
exports.errors = errors;
