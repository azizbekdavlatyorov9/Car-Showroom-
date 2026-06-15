module.exports = class CustomError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
  static badRequest(message, errors = []) {
    return new CustomError(400, message, (errors = []));
  }
  static Forbidden(message, errors = []) {
    return new CustomError(403, message, (errors = []));
  }
  static NotFound(message, errors = []) {
    return new CustomError(404, message, (errors = []));
  }
  static UnAuthorized(message, errors = []) {
    return new CustomError(401, message, (errors = []));
  }
};

