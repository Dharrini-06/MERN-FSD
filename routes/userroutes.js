const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../model/userschema");

const router = express.Router();

router.post("/users", async (req, res) => {
  try {
    const { name, email, password, age } = req.body;

    if (!name || !email || !password || age === undefined || age === null) {
      return res.status(400).json({
        message: "name, email, password, and age are required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

console.log("Age received by route:", req.body.age);
const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age: Number(age)
    });

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age
      }
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;