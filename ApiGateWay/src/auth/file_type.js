global.config = require("../../../../config/config");
const message = require(config.mesages).message;
const fileType = require("file-type");
const fs = require("fs");

function is_allow_type(req, res, next, file_name) {
  (async () => {
    try {
      let file_path =
        req.files[file_name][0].destination +
        "/" +
        req.files[file_name][0].filename;
      let type_last = await fileType.fromFile(file_path);
      if (req.flag == "file not exist") {
        next();
      } else if (!type_last) {
        fs.unlink(file_path, function (err) {
          if (err) {
            console.log(err);
            return message("error", "worng_info", req, res);
          } else {
            return message("error", "worng_info", req, res);
          }
        });
      } else if (
        type_last.ext === "jpg" ||
        type_last.ext === "png" ||
        req.flag == "file not exist"
      ) {
        next();
      } else {
        return message("error", "worng_info", req, res);
      }
    } catch (erer) {
      console.log("-----------------------N-OK", erer);
      return message("error", "worng_info", req, res);
    }
  })();
}

module.exports = is_allow_type;
