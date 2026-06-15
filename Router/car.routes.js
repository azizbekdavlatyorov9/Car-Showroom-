const { Router } = require("express");
const {
  getOneCar,
  getAllCars,
  addCar,
  updateCar,
  deleteCar,
  search,
} = require("../Controllers/car.controller");
const carValidateMiddleware = require("../Middlewares/car.validate.middleware");
const authorization = require("../Middlewares/authorization");
const adminChecker = require("../Middlewares/admin-checker");
const multer = require("../config/multer");

const carRouter = Router();
carRouter.get("/get_all_cars", authorization, getAllCars);
carRouter.get("/get_one_car/:id", authorization, getOneCar);
carRouter.get("/search", authorization, search);
carRouter.post(
  "/add_car",
  adminChecker,
  multer.array("upload_image"),
  carValidateMiddleware,
  addCar,
);
carRouter.put(
  "/update_car/:id",
  adminChecker,
  carValidateMiddleware,
  updateCar,
);
carRouter.delete("/delete_car/:id", adminChecker, deleteCar);

module.exports = carRouter;
