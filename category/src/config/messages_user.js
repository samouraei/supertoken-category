const errors = {
  auth_failed: {
    msg: "کاربر تایید هویت نشد",
    status: 401,
  },
  errors_block: {
    msg: "user not access",
    status: 401,
  },
  errors_not_found: {
    msg: "Profile not found from msg handler",
    status: 404,
  },
  category_not_found: {
    msg: "Category not found",
    status: 404,
  },
  item_not_found: {
    msg: "Item not found in this category",
    status: 404,
  },
};

const suc_messages = {
  register_step_one: {
    msg: "Operation completed successfully",
    status: 200,
    time: 120,
    is_success: true,
  },
};

const not_now_messages = {
  not_find_any_status: {
    msg: "undefined response",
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
message = (type, msg, a, b, token = null) => {
  try {
    // Support both signatures:
    //  - message(type, msg, req, res)
    //  - message(type, msg, res)  (shorthand like Profile service)
    let req = null;
    let res = null;
    if (b && typeof b.status === 'function') {
      // called as (type, msg, req, res)
      req = a;
      res = b;
    } else if (a && typeof a.status === 'function') {
      // called as (type, msg, res)
      res = a;
    } else {
      throw new Error('Invalid arguments passed to message()');
    }

    if (type === 'error') {
      console.log('error  ', errors[msg]);
      return res.status(errors[msg].status).json(res_data(errors[msg]));
    } else if (type === 'success') {
      return res
        .status(suc_messages[msg].status)
        .json(res_data(suc_messages[msg]));
    } else if (type === 'custom_message' || type === 'custom') {
      const status = (msg && msg.status) || 200;
      return res.status(status).json(res_data(msg));
    } else {
      return res
        .status(411)
        .json(res_data(not_now_messages['not_find_any_status']));
    }
  } catch (err) {
    // If res is available, return a 500 payload, otherwise rethrow
    if (b && typeof b.status === 'function') {
      return b.status(500).json({ msg: 'Message not defined', is_success: false });
    }
    throw err;
  }
};

exports.message = message;
exports.msgList = msgList;
