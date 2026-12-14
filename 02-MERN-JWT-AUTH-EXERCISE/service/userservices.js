
const mongoose = require("mongoose");
const User = require("../model/userschema");

// GET ALL USERS
const getAllUsers = async () => {
    return await User.find();
};

// GET USER BY ID
const getUserById = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("Invalid user id");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(id);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

// UPDATE USER
const updateUser = async (id, data) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("Invalid user id");
        error.statusCode = 400;
        throw error;
    }

    const allowedFields = ["name", "email", "age", "password", "role"];

    const invalidFields = Object.keys(data).filter(
        (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        const error = new Error("Invalid fields provided");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(id).select("+password");

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    for (const key of Object.keys(data)) {
        user[key] = data[key];
    }

    await user.save();

    return user;
};

// DELETE USER
const deleteUser = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("Invalid user id");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
