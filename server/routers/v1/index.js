const { adminRounter } = require('./adminRoutes');
const { courseRoutes } = require('./courseRoutes');
const { userRouter } = require('./userRoutes');

const v1Router = require('express').Router();

v1Router.use("/users", userRouter);
v1Router.use("/admin", adminRounter);
v1Router.use("/course", courseRoutes)


module.exports = { v1Router }