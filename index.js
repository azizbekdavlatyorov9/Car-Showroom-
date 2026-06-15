const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/db.config");
const cookieParser = require("cookie-parser");
const authRouter = require("./Router/auth.routes");
const errorMiddleware = require("./Middlewares/error.middleware");
const Path = require("path");
const carRouter = require("./Router/car.routes");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const brandRouter = require("./Router/brand.routes");
require("dotenv").config();
const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use("/uploads", express.static(Path.join(__dirname, "uploads/images")));

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(YAML.load("./docs/documentation.yml")),
); 

// Router
app.use(authRouter);
app.use(carRouter);
app.use(brandRouter);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
