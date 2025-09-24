var axios = require("axios");
const { validationResult } = require("express-validator");
module.exports = {
  My_axios(req, res, url, data, my_methode) {
    if (validationregister(req, res)) return;
    let methode = "";
    if (my_methode == "put") methode = axios.put;
    else if (my_methode == "patch") methode = axios.patch;
    else if (my_methode == "delete") methode = axios.delete;
    else if (my_methode == "get") methode = axios.get;
    else if (my_methode == "post") methode = axios.post;
    if (my_methode == "post" || my_methode == "get") {
      return methode(url, data)
        .then(function (response) {
          if (
            response.data &&
            response.data.pay &&
            response.data.pay == "shaparak_payment"
          )
            return returnPaymentUrl(response, res);
          else return res.json(response.data);
        })
        .catch(function (error) {
          if (error.response) {
            console.log("Error------.", error.response.data);
            if (error.response.status == 500)
              return res.status(400).json(error.response.data);
            return res.status(error.response.status).json(error.response.data);
          } else return res.status(400).json({ msg: "لطفا چند لحظه صبر کنید" });
        });
    } else if (
      my_methode == "patch" ||
      my_methode == "put" ||
      my_methode == "delete"
    ) {
      methode(url, data)
        .then(function (response) {
          return res.json(response.data);
        })
        .catch(function (error) {
          if (error.response) {
            console.log("Error------", error.response.data);
            return res.status(error.response.status).json(error.response.data);
          } else return res.status(400).json({ msg: "لطفا چند لحظه صبر کنید" });
        });
    } else return res.status(400).json({ msg: "متد ارسالی یافت نشد" });
  },

  get_body: (req) => {
    let data = {};
    for (let item in req.body) {
      data[item] = req.body[item];
    }
    if (req.user) {
      data.user_id = req.user.id;
      data.admin_id = req.user.id;
    }
    return data;
  },

  get_query: (req) => {
    let data = {};
    for (let item in req.query) {
      data[item] = req.query[item];
    }
    if (req.user) {
      data.user_id = req.user.id;
      data.admin_id = req.user.id;
    }
    return data;
  },
};

let returnPaymentUrl = (response, res) => {
  let url = "";
  if (response.data.type == "tour") url = process.env.callback_front_tour;
  else
    url =
      response.data.status > 0
        ? process.env.callback_front_visa_Success
        : process.env.callback_front_visa_Failed;
  res.writeHead(302, {
    Location:
      url +
      response.data.status +
      "&transaction_number=" +
      response.data.transaction_number +
      "&trc=" +
      response.data.trc +
      "&orderId=" +
      response.data.orderId +
      "&type=" +
      response.data.type,
  });
  return res.end();
};
function validationregister(req, res) {
  const validation = validationResult(req);
  if (!validation.isEmpty()) {
    let response = res.status(400).json(
      { is_success: false, msg: validation.errors[0].msg } //;params: item.param,
    );
    return response;
  } else return false;
}
