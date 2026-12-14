
const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../service/userservices");

// GET ALL USERS
const getUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            count: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

// GET SINGLE USER
const getUser = async (req, res, next) => {
    try {
        const user = await getUserById(req.params.id);

        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE USER
const updateUserDetails = async (req, res, next) => {
    try {
        const updateData = req.body;

        // Check empty body
        if (
            !updateData ||
            Object.keys(updateData).length === 0
        ) {
            const error = new Error(
                "No fields provided to update"
            );
            error.statusCode = 400;
            throw error;
        }

        // USER cannot change role
        if (
            req.user.role === "USER" &&
            Object.prototype.hasOwnProperty.call(updateData, "role")
        ) {
            const error = new Error(
                "Only ADMIN can change a role"
            );
            error.statusCode = 403;
            throw error;
        }

        // Allowed fields
        const allowedFields = [
            "name",
            "email",
            "password",
            "age"
        ];
        const invalidFields = Object.keys(updateData).filter(
            (field) => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            const error = new Error("Invalid update fields");
            error.statusCode = 400;
            throw error;
        }

        const user = await updateUser(
            req.params.id,
            updateData
        );

        // Never send password in response
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        });
    } catch (error) {
        next(error);
    }
};

// DELETE USER
const removeUser = async (req, res, next) => {
    try {
        await deleteUser(req.params.id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    getUser,
    updateUserDetails,
    removeUser
};

