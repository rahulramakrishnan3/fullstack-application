const adminDb = require('../Models/adminModel');
const { hashPassword, comparePassword } = require('../utilites/passwordUtilities');
const { createToken } = require("../utilites/generateToken");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 3 * 24 * 60 * 60 * 1000,
};

const register = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                error: "All fields must filled."
            })
        }
        const adminAlreadyExist = await adminDb.findOne({ email });
        if (adminAlreadyExist) {
            return res.status(409).json({
                message: "Admin already exist."
            })
        }
        const hasedPassword = await hashPassword(password)
        const newAdmin = new adminDb({
            email, password: hasedPassword
        })
        const saved = await newAdmin.save();
        if (saved) {
            const admin = saved.toObject();
            delete admin.password;
            res.status(201).json({
                message: "Admin created succesfully", admin
            })
        }
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "Internal server error" })
    }
}
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                error: "Email and Password Required"
            })
        }
        const isAdminExist = await adminDb.findOne({ email });
        if (!isAdminExist) {
            return res.status(400).json({
                error: "User not found!"
            })
        }
        const passwordCompareMatch = await comparePassword(password, isAdminExist.password);
        if (!passwordCompareMatch) {
            return res.status(400).json({
                error: "Password Does not match"
            })
        }
        const token = createToken(isAdminExist._id, 'admin');
        res.cookie("admin_token", token, cookieOptions);

        const admin = isAdminExist.toObject();
        delete admin.password;
        return res.status(200).json({ message: "Admin login successful", admin })

    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "Internal server error" })
    }
}
const logout = async (req, res) => {
    try {
        res.clearCookie("admin_token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        });
        res.status(200).json({ message: "Logout Successfull" })
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "Internal server error" })
    }
}

module.exports = { register, login, logout }