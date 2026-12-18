
const express = require("express");
const router = express.Router();

const {
    register,
    login,
    logout,
    getMe
} = require("../controller/authController");

const { protect } = require("../middleware/authMiddleware");

// Register a new user
router.post("/register", register);

// Login user
router.post("/login", login);

// Logout user (protected)
router.post("/logout", protect, logout);

// Get logged-in user details (protected)
router.get("/me", protect, getMe);

module.exports = router;
