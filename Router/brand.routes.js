const { Router } = require("express");
const multer = require("../config/multer");
const { getAllBrands, getOneBrand, addBrand, updateBrand, deleteBrand } = require("../Controllers/brand.controller");
const adminChecker = require("../Middlewares/admin-checker");
const brandValidateMiddleware = require("../Middlewares/brand.validate.middleware");
const authorization = require("../Middlewares/authorization");


const brandRouter = Router();
brandRouter.get("/get_all_brands", authorization, getAllBrands);
brandRouter.get("/get_one_brand/:id", authorization,  getOneBrand);
brandRouter.get("/get_all_brands",authorization, getAllBrands);
brandRouter.post("/add_brand", adminChecker, multer.single("upload_image"), brandValidateMiddleware, addBrand);
brandRouter.put("/update_brand/:id", adminChecker, brandValidateMiddleware, updateBrand);
brandRouter.delete("/delete_brand/:id", adminChecker, deleteBrand);

module.exports = brandRouter;


