
const {
    registerUser,
    loginUser
} = require("../service/authservices");

const generateToken = require("../utils/generateToken");

// Cookie options
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
};

// REGISTER USER
const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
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

// LOGIN USER
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            const error = new Error(
                "Email and password are required"
            );
            error.statusCode = 400;
            throw error;
        }

        const user = await loginUser(email, password);

        const token = generateToken(user._id);

        res.cookie("token", token, {
            ...cookieOptions,
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
};

// LOGOUT USER
const logout = (req, res) => {
    res.clearCookie("token", cookieOptions);

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

// GET LOGGED-IN USER
const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        data: req.user
    });
};

module.exports = {
    register,
    login,
    logout,
    getMe
};
