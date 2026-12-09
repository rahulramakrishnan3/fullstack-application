const jwt = require("jsonwebtoken");

const authAdmin = (req, res, next) => {
    try {
        const { admin_token } = req.cookies;
        if (!admin_token) {
            return res.status(401).json({
                error: "JWT token not found"
            })
        }
        const varifiedToken = jwt.verify(admin_token, process.env.JWT_SECRET_KEY);
        if (!varifiedToken) {
            return res.status(401).json({
                error: "Admin not autherised"
            })
        }
        if (varifiedToken.role !== "admin") {
            return res.status(401).json({
                error: "Access denied!"
            })
        }
        req.admin = varifiedToken.id;
        next()
    } catch (error) {
        res.status(error.status || 401).json({ error: error.message || "Admin Authentication failed" })
    }
}

module.exports = authAdmin;