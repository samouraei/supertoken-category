const { StatusCodes } = require("http-status-codes");

class CustomError extends Error {
  constructor(message, comingFrom) {
    super(message);
    this.comingFrom = comingFrom;
  }

  serializeErrors() {
    // if (this.statusCode == 500 || this.statusCode == 503)
    //   return {
    //     message: "try again ...",
    //     statusCode: this.statusCode,
    //     status: this.status,
    //     comingFrom: "",
    //   };
    // else
    return {
      message: this.message,
      statusCode: this.statusCode,
      status: this.status,
      comingFrom: this.comingFrom,
    };
  }
}

class BadRequestError extends CustomError {
  constructor(message, comingFrom) {
    super(message, comingFrom);
    this.statusCode = StatusCodes.BAD_REQUEST;
    this.status = "error";
  }
}

class NotFoundError extends CustomError {
  constructor(message, comingFrom) {
    super(message, comingFrom);
    this.statusCode = StatusCodes.NOT_FOUND;
    this.status = "error";
  }
}

class NotAuthorizedError extends CustomError {
  constructor(message, comingFrom) {
    super(message, comingFrom);
    this.statusCode = StatusCodes.UNAUTHORIZED;
    this.status = "error";
  }
}

class FileTooLargeError extends CustomError {
  constructor(message, comingFrom) {
    super(message, comingFrom);
    this.statusCode = StatusCodes.REQUEST_TOO_LONG;
    this.status = "error";
  }
}

class ServerError extends CustomError {
  constructor(message, comingFrom) {
    super(message, comingFrom);
    this.statusCode = StatusCodes.SERVICE_UNAVAILABLE;
    this.status = "error";
  }
}

class InternalServerError extends CustomError {
  constructor(message, comingFrom) {
    super(message, comingFrom);
    this.statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
    this.status = "error";
  }
}

module.exports = {
  CustomError,
  BadRequestError,
  NotFoundError,
  NotAuthorizedError,
  FileTooLargeError,
  ServerError,
  InternalServerError,
};
