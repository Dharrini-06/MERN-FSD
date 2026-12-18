const User = require("../model/userSchema");
const registerUser = async (data) => {
  const { name, email, password, age } = data || {};
  const user = new User({ name, email, password, age, role: "USER" });
  await user.save();
  return user;
};
const loginUser = async (email, password) => {
  const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select("+password");
  if (!user) { const e = new Error("User not found with this email"); e.statusCode = 404; throw e; }
  const valid = await user.comparePassword(password);
  if (!valid) { const e = new Error("Incorrect password"); e.statusCode = 401; throw e; }
  return user;
};
module.exports = { registerUser, loginUser };
