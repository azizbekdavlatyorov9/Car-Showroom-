const { Schema, model } = require("mongoose");

const Car = new Schema(
  {
    brand: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },

    tonirovka: {
      type: String,
      default: "Yo'q",
      enum: ["Yo'q", "Bor"],
    },
    engine: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    distance: {
      type: Number,
      required: true,
    },
    gearbox: {
      type: String,
      enum: ["Manual", "Automatic"],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
      picture: [
     {
       type: String,
      required: true,
     }],
     interior_design: [
       String
     ],
     exterior_design: [
      String
     ],
    },
  {
    versionKey: false,
    timeStamps: true,
  },
);

const CarSchema = model("Car", Car);
module.exports = CarSchema;
