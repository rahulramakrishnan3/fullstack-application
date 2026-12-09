const { register, login } = require("../../controllers/userControllers");

const userRouter = require("express").Router();

userRouter.post("/create", register);
userRouter.post("/login", login);



module.exports = { userRouter }