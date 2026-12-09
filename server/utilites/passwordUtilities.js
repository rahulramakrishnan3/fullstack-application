const bcrypt = require("bcrypt");

const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt();
    const hasedPassword = bcrypt.hash(password, salt);
    return hasedPassword;
}

const comparePassword = async (password, comparePassword) => {
    const passwordMatch = await bcrypt.compare(password, comparePassword);
    return passwordMatch;
}

module.exports = { hashPassword, comparePassword }