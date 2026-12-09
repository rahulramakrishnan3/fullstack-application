const userDb = require("../Models/userModel");
const { createToken } = require("../utilites/generateToken");
const { hashPassword, comparePassword } = require("../utilites/passwordUtilities");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 3 * 24 * 60 * 60 * 1000,
};

const register = async (req, res) => {
    try {
        const { name, email, phone, password, cPassword } = req.body;
        if (!name || !email || !phone || !password || !cPassword) {
            return res.status(400).json({
                error: "All fields must be filled"
            })
        }
        if (!password || !cPassword) {
            return res.status(400).json({
                error: "Password and confirm password are required!",
            })
        };
        if (password !== cPassword) {
            return res.status(400).json({
                error: "Password and confirm Dosen't match!",
            })
        }

        const isUserExist = await userDb.findOne({ email });
        if (isUserExist) {
            return res.status(400).json({
                error: "User email already exist!"
            })
        }

        const hasedPassword = await hashPassword(password);

        const newUser = new userDb({
            name, email, phone, password: hasedPassword
        })

        const saved = await newUser.save();
        if (saved) {
            const token = createToken(saved._id);
            res.cookie('token', token, cookieOptions);
            return res.status(200).json({
                message: "User created "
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
        const isUserExist = await userDb.findOne({ email });
        if (!isUserExist) {
            return res.status(400).json({
                error: "User not found!"
            })
        }

        const passwordCompareMatch = await comparePassword(password, isUserExist.password);
        if (!passwordCompareMatch) {
            return res.status(400).json({
                error: "Password Does not match"
            })
        }
        const token = createToken(isUserExist._id);
        res.cookie('token', token, cookieOptions);
        const user = isUserExist.toObject();
        delete user.password;
        return res.status(200).json({ message: "User login successful", user })

    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || "Internal server error" })
    }
}
const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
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