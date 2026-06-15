const { Schema, model } = require("mongoose");

const Brand = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },

    upload_image: {
      type: String,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);
const BrandSchema = model("Brand", Brand);
module.exports = BrandSchema;