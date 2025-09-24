// const Logs = require('./messages_log')
// REER last count: 1

const errors = {
  auth_failed: {
    msg: "کاربر تایید هویت نشد",
    status: 401,
  },
  errors_block: {
    msg: "user not access",
    status: 401,
  },
};

const suc_messages = {
  register_step_one: {
    msg: "عملیات با موفقیت انجام شد",
    status: 200,
    time: 120,
    is_success: true,
  },
};

const not_now_messages = {
  not_find_any_status: {
    msg: "پاسخ نا مشخص",
    status: 411,
  },
};

const msgList = {
  error: errors,
  success: suc_messages,
};

res_data = (data) => {
  let obj = {},
    keyss = Object.keys(data);
  Object.keys(data).map((item) => {
    if (item != "status") obj[item] = data[item];
  });

  return obj;
};
message = (type, msg, req, res, token = null) => {
  try {
    if (type === "error") {
      console.log("error  ", errors[msg]);
      return res.status(errors[msg].status).json(res_data(errors[msg]));
    } else if (type === "success") {
      return res
        .status(suc_messages[msg].status)
        .json(res_data(suc_messages[msg]));
    } else if (type === "custom_message") {
      return res.status(msg.status).json(res_data(msg));
    } else {
      return res
        .status(411)
        .json(res_data(not_now_messages["not_find_any_status"]));
    }
  } catch (err) {
    return res
      .status(500)
      .json({ msg: "پیام تعریف نشده است", is_success: false });
  }
};

exports.message = message;
exports.msgList = msgList;
