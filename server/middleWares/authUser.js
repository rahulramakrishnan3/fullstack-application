const jwt = require("jsonwebtoken");

const authUser = (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({
                error: "JWT token not found"
            })
        }
        const varifiedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if (!varifiedToken) {
            return res.status(401).json({
                error: "User not autherised"
            })
        }
        if (varifiedToken.role !== "user") {
            return res.status(401).json({
                error: "Access denied!"
            })
        }
        req.user = varifiedToken.id;
        next()
    } catch (error) {
        res.status(error.status || 401).json({ error: error.message || "User Authentication failed" })
    }
}

module.exports = authUser;