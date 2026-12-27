
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const ADMIN_EMAIL = "thriveni1210@gmail.com";

// Verify login
const protect = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Please login to continue."
            });
        }

        const token = authorization.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id)
            .select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User account not found."
            });
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired login. Please login again."
        });
    }
};

// Verify admin permission
const adminOnly = (req, res, next) => {
    const email = String(req.user?.email || "").toLowerCase();

    if (email === ADMIN_EMAIL) {
        return next();
    }

    return res.status(403).json({
        message: "Access denied. Admin permission required."
    });
};

module.exports = protect;
module.exports.adminOnly = adminOnly;
