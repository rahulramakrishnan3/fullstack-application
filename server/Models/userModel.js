const mongoose = require("mongoose");

const userScema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true,

    },
    password: {
        type: String,
        required: true,

    }
}, {
    timestamps: true
})


module.exports = new mongoose.model("user", userScema)