const CarSchema = require("../Schema/car.schema");
const CustomError = require("../error/error");

const getAllCars = async (req, res, next) => {
  try {
    const car = await CarSchema.find();

    res.status(200).json(car);
  } catch (error) {
    next(error);
  }
};

const search = async (req, res, next) => {
  try {
    const { searchingvalue } = req.query;
    const car = await CarSchema.find({
      model: { $regex: searchingvalue, $options: "i" },
    });

    res.status(200).json(car);
  } catch (error) {
    next(error);
  }
};

const addCar = async (req, res, next) => {
  try {
    const {
      brand,
      model,
      price,
      tonirovka,
      engine,
      year,
      color,
      distance,
      gearbox,
      description,
      interior_design,
      exterior_design,
    } = req.body;

    const pictures = req.files.map(
      (file) => "http://localhost:4001/uploads/" + file.filename,
    );

    await CarSchema.create({
      brand,
      model,
      price,
      tonirovka,
      engine,
      year,
      color,
      distance,
      gearbox,
      description,
      interior_design,
      exterior_design,
      picture: pictures,
    });

    res.status(201).json({
      message: "Added new Car",
    });
  } catch (error) {
    next(error);
  }
};

const getOneCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    const foundedCar = await CarSchema.findById(id);

    if (!foundedCar) {
      throw CustomError.NotFound("Car not found");
    }

    res.status(200).json(foundedCar);
  } catch (error) {
    next(error);
  }
};

const updateCar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      brand,
      model,
      price,
      tonirovka,
      engine,
      year,
      color,
      distance,
      gearbox,
      description,
      interior_design,
      exterior_design,
    } = req.body;

    const foundedCar = await CarSchema.findById(id);

    if (!foundedCar) {
      throw CustomError.NotFound("Car not found");
    }

    await CarSchema.updateOne(
      { _id: id },
      {
        brand,
        model,
        price,
        tonirovka,
        engine,
        year,
        color,
        distance,
        gearbox,
        description,
        interior_design,
        exterior_design,
      },
    );

    res.status(200).json({
      message: "Updated Car ",
    });
  } catch (error) {
    next(error);
  }
};

const deleteCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    const foundedCar = await CarSchema.findById(id);

    if (!foundedCar) {
      throw CustomError.NotFound("Car not found");
    }

    await CarSchema.findByIdAndDelete({ _id: id });

    res.status(200).json({
      message: "Deleted Car",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCars,
  addCar,
  getOneCar,
  updateCar,
  deleteCar,
  search,
};
