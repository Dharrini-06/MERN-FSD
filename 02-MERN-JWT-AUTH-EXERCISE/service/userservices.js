
const User = require("../model/userSchema");

const getAllUsers = async () => {
    const users = await User.find().select("-password");

    return users;
};


const getUserById = async (id) => {
    const user = await User.findById(id).select("-password");

    return user;
};


const updateUser = async (id, updates) => {


    const user = await User.findById(id);

    if (!user) {
        return null;
    }

    
    Object.assign(user, updates);

    
    await user.save();

    
    const userObject = user.toObject();
    delete userObject.password;

    return userObject;
};


const deleteUser = async (id) => {
    const user = await User.findByIdAndDelete(id);

    return user;
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
