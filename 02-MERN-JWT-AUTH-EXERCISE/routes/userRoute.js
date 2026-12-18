
const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controller/userController");

const {
    protect,
    authorizeRoles,
    ownProfileOrAdmin
} = require("../middleware/authMiddleware");

// Get all users - ADMIN only
router.get("/", protect, authorizeRoles("ADMIN"), getAllUsers);

// Get user by ID - own profile or ADMIN
router.get("/:id", protect, ownProfileOrAdmin, getUserById);

// Update user - own profile or ADMIN
router.patch("/:id", protect, ownProfileOrAdmin, updateUser);

// Delete user - ADMIN only
router.delete("/:id", protect, authorizeRoles("ADMIN"), deleteUser);

module.exports = router;
