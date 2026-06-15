const CustomError = require("../error/error");
const brandValidator = require("../validator/brand.validator");
module.exports = function (req, res, next) {
  const { error } = brandValidator(req.body);

  if (error) {
    throw CustomError.BadRequest(error);
  }
     
  next();
};
