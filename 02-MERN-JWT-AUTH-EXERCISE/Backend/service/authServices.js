
const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");

const registerUser = async ({ name, email, password, age }) => {
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/.test(password || "")) {
    const error = new Error("Password must contain at least 8 characters, uppercase, lowercase, and a special character");
    error.statusCode = 400;
    throw error;
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  return User.create({
    name,
    email: email.toLowerCase(),
    password: passwordHash,
    age
  });
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    const error = new Error("Incorrect password");
    error.statusCode = 401;
    throw error;
  }

  return user;
};

module.exports = { registerUser, loginUser };
