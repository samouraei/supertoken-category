const path = require("path");
const msgList = require("./messages_user").msgList;
module.exports = {
  key: process.env.key_JWT,
  pool: path.resolve("./src/modals"),
  EX_redis_logincode_mail: 180,
  EX_redis_logincode_cell: 120,
  count_redis_logincode: 2,

  controller: path.resolve("./src/controller/api/"),
  transform: path.resolve("./src/transform/"),
  config: path.resolve("./src/config/"),
  utility: path.resolve("./src/utility/"),
  modal: path.resolve("./src/modals/"),
  mesages: path.resolve("./src/config/messages_user"),
  msgList: msgList,
  input_en_whitelist:
    "qwertyuiopasdfghjklzxcvbnm1234567890QWERTYUIOPASDFGHJK/- LZXCVBNM_.",
  input_fa_whitelist: "ضصثقفغعهخحجچشسیبلاتآنمکگظطزرذدپو ",
  input_fa_en_whitelist:
    'ضصثقفغعهخحجچشسیبلاتنمکگظطزرذدپو ".?!؟)(!,و":/qwertyuiop۱۲۳۴۵۶۷۸۹۰asdfghjklzxcvbnm1234567890QWERTYUIOPASDFGHJK/- LZXCVBNM_.',
  input_fa_regex: "^(?!s*$)[\u0600-\u06FF0-9.s]{0,}$",
  saltRounds: 10,
  logger: require("../utility/logger"),
  array_countries: [],

  prePage: 10,
  capthcaTimeout: 60,
  privilages: [1, 2, 3, 4, 5, 6, 7, 8],
};
