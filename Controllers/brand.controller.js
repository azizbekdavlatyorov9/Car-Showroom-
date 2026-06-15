const CustomError = require("../error/error");
const BrandSchema = require("../Schema/brand.schema");

// Get All Brands
const getAllBrands = async (req, res, next) => {
  try {
    const brands = await BrandSchema.find();

    res.status(200).json(brands);
  } catch (error) {
    next(error);
  }
};

// Get One Brand
const getOneBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    const brand = await BrandSchema.findById(id);

    if (!brand) {
      throw CustomError.NotFound("Brand not found");
    }

    res.status(200).json(brand);
  } catch (error) {
    next(error);
  }
};

// Add Brand
const addBrand = async (req, res, next) => {
  try {
    
    const { name, } = req.body;

    await BrandSchema.create({
      name,
      upload_image: "http://localhost:4001/uploads/" + req.file.filename,
    });

    res.status(201).json({
      message: "Added new Brand",
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

// Update Brand
const updateBrand = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const brand = await BrandSchema.findById(id);

    if (!brand) {
      throw CustomError.NotFound("Brand not found");
    }

    const updateData = { name };

    if (req.file) {
      updateData.logo =
        "http://localhost:4001/uploads/" + req.file.filename;
    }

    await BrandSchema.findByIdAndUpdate(id, updateData);

    res.status(200).json({
      message: "Updated Brand",
    });
  } catch (error) {
    next(error);
  }
};

// Delete Brand
const deleteBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    const brand = await BrandSchema.findById(id);

    if (!brand) {
      throw CustomError.NotFound("Brand not found");
    }

    await BrandSchema.findByIdAndDelete(id);

    res.status(200).json({
      message: "Deleted Brand",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBrands,
  getOneBrand,
  addBrand,
  updateBrand,
  deleteBrand,
};