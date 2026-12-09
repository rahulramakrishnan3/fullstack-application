const { register, login, logout } = require("../../controllers/adminController");

const adminRounter = require("express").Router();

adminRounter.post("/create", register);
adminRounter.post("/login", login);
adminRounter.post("/logout", logout);

module.exports = { adminRounter }