

const User = require("../model/userschema");

// REGISTER USER
const registerUser = async (userData) => {
    const {
        name,
        email,
        password,
        age
    } = userData;

    const user = new User({
        name,
        email,
        password,
        age,
        role: "USER"
    });

    return await user.save();
};

// LOGIN USER
const loginUser = async (email, password) => {
    const user = await User.findOne({
        email: email.toLowerCase().trim()
    }).select("+password");

    if (!user) {
        const error = new Error(
            "User not found with this email"
        );
        error.statusCode = 404;
        throw error;
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        const error = new Error("Incorrect password");
        error.statusCode = 401;
        throw error;
    }

    return user;
};

module.exports = {
    registerUser,
    loginUser
};
