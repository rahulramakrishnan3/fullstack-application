const mongoose = require("mongoose");

const adminScema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,

    }
}, {
    timestamps: true
});


module.exports = new mongoose.model('admin', adminScema);