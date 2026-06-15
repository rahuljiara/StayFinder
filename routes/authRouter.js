const express = require('express');
const authRouter = express.Router();

// controller
const authController = require("../controllers/authController")

authRouter.get("/login", authController.getLogin);
authRouter.post("/login", authController.postLogin);
authRouter.get("/logout", authController.getLogout);
authRouter.get("/signup", authController.getSignup);
authRouter.post("/signup", authController.postSignup);


exports.authRouter = authRouter; 