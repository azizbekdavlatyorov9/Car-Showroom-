const joi = require("joi");

const gearbox = {
  automatic: "Automatic",
  manual: "Manual",
};
const tonirovka = {
  yoq: "Yo'q",
  bor: "Bor",
};


module.exports = function (data) {
  const schema = joi.object({
    brand: joi.string().required(),
    model: joi.string().required(),
    price: joi.string().required(),
    tonirovka: joi.string().valid(...Object.values(tonirovka)).required(),
    gearbox: joi
      .string()
      .valid(...Object.values(gearbox))
      .required(),
    engine: joi.string().required(),
    year: joi.string().required(),
    color: joi.string().required(),
    distance: joi.string().required(),
    description: joi.string().required(),
    interior_design: joi.array().items(joi.string()),
    exterior_design: joi.array().items(joi.string()),
    picture: joi.array().items(joi.string())
  });
  return schema.validate(data);
};
