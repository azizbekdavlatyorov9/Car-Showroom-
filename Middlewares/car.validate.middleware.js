const CustomError = require("../error/error");
const carValidator = require("../validator/car.validator");

module.exports = function (req, res, next) {
  const { error } = carValidator(req.body);

  if (error) {
    throw CustomError.BadRequest(error);
  }

  next();
};
