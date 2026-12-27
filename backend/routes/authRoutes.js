
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

const ADMIN_EMAIL = "thriveni1210@gmail.com";

const createToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

const formatUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    isAdmin:
        String(user.email || "").toLowerCase() === ADMIN_EMAIL
});

// SIGNUP - CUSTOMER ACCOUNT ONLY
router.post("/signup", async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body;

        if (!name || !email || !mobile || !password) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Enter a valid email address."
            });
        }

        if (!/^[6-9][0-9]{9}$/.test(mobile)) {
            return res.status(400).json({
                message: "Enter a valid 10-digit Indian mobile number."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters."
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email: normalizedEmail,
            mobile,
            password: hashedPassword
        });

        const token = createToken(user._id);

        return res.status(201).json({
            message: "Account created successfully!",
            token,
            user: formatUser(user)
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered."
            });
        }

        return res.status(500).json({
            message: "Unable to create account."
        });
    }
});

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Enter your email and password."
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const token = createToken(user._id);

        return res.status(200).json({
            message: "Login successful!",
            token,
            user: formatUser(user)
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to login."
        });
    }
});

// GET LOGGED-IN USER
router.get("/me", protect, async (req, res) => {
    return res.status(200).json({
        user: {
            ...req.user.toObject(),
            isAdmin:
                String(req.user.email || "").toLowerCase() === ADMIN_EMAIL
        }
    });
});

module.exports = router;
