const { Router } = require("express");
const authValidateMiddleware = require("../Middlewares/auth.validate.middleware");
const authorization = require("../Middlewares/authorization");
const { Register, Verify, Login, Logout, forgotPassword, changePassword, getProfile } = require("../Controllers/auth.controller");
const refreshToken = require("../Middlewares/refresh-token");



const authRouter = Router();
authRouter.post("/register", authValidateMiddleware, Register);
authRouter.post("/verify", Verify);
authRouter.post("/login", Login);
authRouter.get("/refresh", refreshToken);
authRouter.get("/logout", Logout)
authRouter.post("/forgot-password", forgotPassword);
authRouter.post("/change-password", authorization, changePassword);
authRouter.get("/profile", authorization, getProfile )


module.exports = authRouter;
