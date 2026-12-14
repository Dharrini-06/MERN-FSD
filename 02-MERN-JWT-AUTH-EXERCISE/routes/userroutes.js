
const express = require("express");

const router = express.Router();

// Import controller functions
const {
    getUsers,
    getUser,
    updateUserDetails,
    removeUser
} = require("../controller/usercontroller");

// Import authentication middleware
const {
    protect,
    authorizeRoles,
    ownProfileOrAdmin
} = require("../middleware/authmiddleware");

// GET ALL USERS - ADMIN ONLY
router.get(
    "/",
    protect,
    authorizeRoles("ADMIN"),
    getUsers
);

// GET SINGLE USER - OWN PROFILE OR ADMIN
router.get(
    "/:id",
    protect,
    ownProfileOrAdmin,
    getUser
);

// UPDATE USER - OWN PROFILE OR ADMIN
router.patch(
    "/:id",
    protect,
    ownProfileOrAdmin,
    updateUserDetails
);

// DELETE USER - ADMIN ONLY
router.delete(
    "/:id",
    protect,
    authorizeRoles("ADMIN"),
    removeUser
);

module.exports = router;
